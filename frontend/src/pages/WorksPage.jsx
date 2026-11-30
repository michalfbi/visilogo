import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import Seo from '../components/Seo';
import { BrowserShot, PhoneShot } from '../components/WorkFrames';
import { CtaBand, PageHead } from '../components/studio/ui';
import { works, WORKS_AS_OF } from '../data/works';
import { crumbSchema } from '../lib/schema';
import { SITE_URL } from '../lib/site';
import { nb } from '../lib/typo';

const PATH = '/realizacje';

const listSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Realizacje VisiLogo',
  itemListElement: works.map((work, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: work.name,
    url: `${SITE_URL}${PATH}#${work.id}`,
  })),
};

const Work = ({ work, index }) => (
  <article id={work.id} className="work" aria-labelledby={`${work.id}-t`}>
    <header className="work__head">
      <p className="work__tags">
        <span className="work__tag">{work.tag}</span>
        {work.own && <span className="work__tag work__tag--own">Projekt własny</span>}
      </p>
      <h2 id={`${work.id}-t`}>{work.name}</h2>
      <p className="lead">{nb(work.summary)}</p>
      <dl className="work__facts">
        {work.facts.map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{nb(value)}</dd>
          </div>
        ))}
      </dl>
      <a href={work.url} className="btn work__live" target="_blank" rel="noopener noreferrer">
        {`Otwórz ${work.domain}`}
        <ArrowUpRight size={18} aria-hidden="true" />
      </a>
    </header>

    <div className="work__stage">
      <BrowserShot shot={work.desktop} domain={work.domain} eager={index === 0} />
      <PhoneShot shot={work.phone} />
    </div>

    <div className="work__best">
      <h3 className="work__h">Co na tej stronie działa najlepiej</h3>
      <ol className="work__points">
        {work.points.map((point, i) => (
          <li key={point.title}>
            <span className="work__num" aria-hidden="true">
              {i + 1}
            </span>
            <h4>{nb(point.title)}</h4>
            <p>{nb(point.text)}</p>
          </li>
        ))}
      </ol>
    </div>

    <div className="work__details">
      {work.details.map((detail) => (
        <figure key={detail.caption} className="shot shot--detail">
          <img src={detail.src} width={detail.width} height={detail.height} alt={detail.alt} loading="lazy" decoding="async" />
          <figcaption>{nb(detail.caption)}</figcaption>
        </figure>
      ))}
    </div>
  </article>
);

const WorksPage = () => (
  <>
    <Seo
      title="Realizacje: strony internetowe zbudowane przez VisiLogo | Kielce"
      description="Trzy ostatnie strony, które zbudowaliśmy: Autotest, Odzew i CleanRide. Zobacz zrzuty z komputera i telefonu, najlepsze elementy każdej strony i linki do wersji na żywo."
      path={PATH}
      jsonLd={[crumbSchema([{ name: 'Realizacje', path: PATH }]), listSchema]}
    />

    <PageHead
      crumbs={[{ label: 'Realizacje' }]}
      art="launch"
      title="Realizacje: trzy ostatnie strony, które zbudowaliśmy"
      lead="Każdą możesz otworzyć i sprawdzić sam, na telefonie i na komputerze. Przy każdej pokazujemy, co naszym zdaniem działa na niej najlepiej."
      wide
    >
      <nav className="work-jump" aria-label="Przejdź do realizacji">
        {works.map((work) => (
          <a key={work.id} href={`#${work.id}`}>
            {work.name}
          </a>
        ))}
      </nav>
    </PageHead>

    <section className="section section--s works" aria-label="Realizacje">
      <div className="container">
        {works.map((work, index) => (
          <Work key={work.id} work={work} index={index} />
        ))}
        <p className="label works__note">{`Zrzuty ekranu z ${WORKS_AS_OF}. Strony żyją dalej, więc na żywo mogą wyglądać już trochę inaczej.`}</p>
      </div>
    </section>

    <CtaBand
      title="Chcesz taką stronę dla swojej firmy?"
      text="Opowiedz, czym się zajmujesz. W ciągu jednego dnia roboczego dostaniesz zakres, cenę i termin na piśmie."
      secondary={{ href: '/cennik', label: 'Zobacz cennik' }}
    />
  </>
);

export default WorksPage;
