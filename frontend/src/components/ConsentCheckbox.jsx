import React from 'react';

/* Marketing consent is always optional: no form on the site may depend on it.
   Wording version: mkt-email-site-v1 (see the W5 legal file). Change the text = new version. */
export const MARKETING_CONSENT_VERSION = 'mkt-email-site-v1';
const ConsentCheckbox = ({ marketingConsent, setMarketingConsent, disabled }) => (
  <label className="check">
    <input
      type="checkbox"
      name="marketing_consent"
      checked={marketingConsent}
      onChange={(e) => setMarketingConsent(e.target.checked)}
      disabled={disabled}
    />
    <span>
      Chcę dostawać od VisiLogo (Michał Pakuła) e-maile z informacjami o usługach: tworzeniu, naprawie i opiece nad stronami internetowymi, w tym zaproszenie na bezpłatną konsultację (opcjonalnie). Zgodę mogę cofnąć w każdej chwili linkiem w każdej wiadomości.
    </span>
  </label>
);

export default ConsentCheckbox;
