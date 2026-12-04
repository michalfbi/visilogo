import Anthropic from '@anthropic-ai/sdk';

/*
 * Claude looks at the phone screenshot of the first screen, the way a customer would,
 * and answers four yes/no questions plus one plain sentence. It does not write the
 * problems or prices: those come from measured facts in findings.mjs.
 */
export const AI_MODEL = process.env.AUDIT_AI_MODEL || 'claude-opus-5-5';

const SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    business_clear: { type: 'boolean', description: 'Czy z samego pierwszego ekranu klient zrozumie, czym zajmuje się firma i jaką usługę oferuje.' },
    business_description: { type: 'string', description: 'Czym zajmuje się firma według pierwszego ekranu, najwyżej 10 słów. Pusty, gdy nie da się tego stwierdzić.' },
    phone_visible: { type: 'boolean', description: 'Czy na zrzucie widać numer telefonu albo przycisk do dzwonienia.' },
    contact_button_visible: { type: 'boolean', description: 'Czy na zrzucie widać przycisk lub link prowadzący do kontaktu, wyceny, rezerwacji albo zamówienia.' },
    obstruction: { type: 'boolean', description: 'Czy ponad połowę zrzutu zasłania okno cookies, wyskakujące okno albo ekran ładowania.' },
    first_impression: { type: 'string', description: 'Jedno lub dwa zdania po polsku: co klient widzi na pierwszym ekranie telefonu. Tylko to, co widać na zrzucie.' },
    confidence: { type: 'string', enum: ['wysoka', 'niska'], description: 'niska, gdy zrzut jest nieczytelny, pusty albo zasłonięty.' },
  },
  required: ['business_clear', 'business_description', 'phone_visible', 'contact_button_visible', 'obstruction', 'first_impression', 'confidence'],
};

const SYSTEM = `Oceniasz pierwszy ekran strony firmowej na telefonie, tak jak zobaczy go klient, który wszedł na stronę pierwszy raz.
Dostajesz zrzut ekranu telefonu i fragment tekstu strony. Odpowiadasz wyłącznie na podstawie tego, co widać na zrzucie: tekst strony służy tylko do odczytania drobnego druku.
Nie zgaduj. Jeśli czegoś nie widać na zrzucie, odpowiedz false. Jeśli zrzut jest pusty, nieczytelny lub zasłonięty, ustaw confidence na „niska”.
Pisz rzeczowo i życzliwie, bez ocen typu „fatalna”, bez marketingu i bez rad.`;

const splitDataUrl = (dataUrl) => {
  const match = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(dataUrl || '');
  return match ? { mediaType: match[1], data: match[2] } : null;
};

/* Returns the parsed answer, or null when there is no key, no screenshot, a refusal or an error. */
export const reviewFirstScreen = async ({ screenshot, url, title, textSample }, { client, apiKey = process.env.ANTHROPIC_API_KEY, log = console } = {}) => {
  const image = splitDataUrl(screenshot);
  if (!image || (!client && !apiKey)) return null;
  const anthropic = client || new Anthropic({ apiKey, timeout: 45000, maxRetries: 1 });
  try {
    const response = await anthropic.beta.messages.create({
      model: AI_MODEL,
      max_tokens: 4000,
      system: SYSTEM,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'low', format: { type: 'json_schema', schema: SCHEMA } },
      messages: [
        {
          role: 'user',
          content: [
            { type: 'image', source: { type: 'base64', media_type: image.mediaType, data: image.data } },
            {
              type: 'text',
              text: `Adres: ${url}\nTytuł strony: ${title || '(brak)'}\nPoczątek tekstu strony:\n${(textSample || '').slice(0, 1200)}`,
            },
          ],
        },
      ],
    });
    if (response.stop_reason !== 'end_turn') {
      log.warn?.('first-screen review stopped', response.stop_reason);
      return null;
    }
    const textBlock = response.content.find((block) => block.type === 'text');
    const parsed = JSON.parse(textBlock?.text || 'null');
    return parsed && { ...parsed, model: response.model, usage: { input: response.usage?.input_tokens, output: response.usage?.output_tokens } };
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) log.warn?.('first-screen review rate limited');
    else if (error instanceof Anthropic.APIError) log.error?.('first-screen review API error', error.status, error.message);
    else log.error?.('first-screen review failed', error.message);
    return null;
  }
};
