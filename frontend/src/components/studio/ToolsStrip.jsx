import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const TOOLS = [
  { href: '/audyt-strony', title: 'Audyt strony w 60 sekund', desc: '3 największe problemy Twojej strony, godziny i cena poprawek.' },
  { href: '/pojedynek', title: 'Test szybkości strony', desc: 'Szybkość Twojej strony na tle konkurenta, dane z Google.' },
  { href: '/szpieg-reklam', title: 'Szpieg reklam', desc: 'Reklamy, które konkurencja puszcza na Facebooku i w Google.' },
  { href: '/skaner', title: 'Skaner linków', desc: 'Jak wygląda Twój link po wklejeniu na LinkedIn czy w komunikatorze.' },
  { href: '/baza-promptow', title: 'Baza promptów AI', desc: 'Gotowe prompty dla lokalnych firm: wizytówka Google, strona, posty, reklamy.' },
  { href: '/generator-qr', title: 'Generator QR', desc: 'Darmowe kody QR do druku, bez znaków wodnych.' },
];

/* The other free tools, shown at the foot of each tool page. */
const ToolsStrip = ({ current }) => (
  <section className="section--band tools-strip" aria-labelledby="tools-strip-title">
    <div className="container">
      <h2 id="tools-strip-title" className="tools-strip__h">
        Pozostałe darmowe narzędzia
      </h2>
      <ul className="tools-strip__list">
        {TOOLS.filter((t) => t.href !== current).map((tool) => (
          <li key={tool.href}>
            <Link to={tool.href}>
              <strong>
                {tool.title}
                <ArrowUpRight size={16} aria-hidden="true" />
              </strong>
              <span>{tool.desc}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ToolsStrip;
