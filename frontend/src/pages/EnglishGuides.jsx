import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import ArticleBody from '../components/ArticleBody';
import GuideForm from '../components/GuideForm';
import Seo from '../components/Seo';
import { guideEnBySlug, guidesEn } from '../data/guidesEn';
import { SITE_URL } from '../lib/site';

const PATH = '/en/guides';
const formatDate = (value) => new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

const Crumbs = ({ current }) => (
  <nav className="crumbs label" aria-label="Breadcrumbs">
    <ol>
      <li>
        <Link to="/en">VisiLogo</Link>
      </li>
      {current && (
        <li>
          <Link to={PATH}>Guides</Link>
        </li>
      )}
      <li>
        <span aria-current="page">{current || 'Guides'}</span>
      </li>
    </ol>
  </nav>
);

/* The list of guides; also used on /en. */
export const GuideList = ({ guides = guidesEn }) => (
  <ol className="posts">
    {guides.map((guide) => (
      <li key={guide.slug} className="post">
        <Link to={`${PATH}/${guide.slug}`} className="post__link">
          <span className="post__meta label">
            <time dateTime={guide.date}>{formatDate(guide.date)}</time>
            <span>{guide.category}</span>
          </span>
          <span className="post__body">
            <h2>{guide.title}</h2>
            <p>{guide.excerpt}</p>
          </span>
          <ArrowUpRight className="post__arrow" size={22} aria-hidden="true" />
        </Link>
      </li>
    ))}
  </ol>
);

export const EnglishGuides = () => (
  <>
    <Seo
      lang="en"
      title="Website guides for business owners | VisiLogo"
      description="What to do when your website breaks, when the web designer stops replying and when you cannot log in. Step by step, in plain English."
      path={PATH}
    />
    <header className="page-head proof">
      <div className="container">
        <Crumbs />
        <div className="page-head__grid">
          <div className="page-head__text">
            <h1 className="page-head__h1--wide">Website guides for business owners</h1>
            <p className="lead">What to do when a site breaks or you lose access to it, in the order worth checking.</p>
          </div>
        </div>
      </div>
    </header>
    <section className="section section--s" aria-label="Guides">
      <div className="container">
        <GuideList />
      </div>
    </section>
  </>
);

const EnglishGuide = () => {
  const { slug } = useParams();
  const guide = guideEnBySlug(slug);

  if (!guide) {
    return (
      <section className="section">
        <div className="container empty">
          <Seo lang="en" title="Guide not found | VisiLogo" description="This guide may have been moved or removed." path={PATH} noindex />
          <h1>We could not find this guide</h1>
          <Link to={PATH} className="btn">
            All guides
          </Link>
        </div>
      </section>
    );
  }

  const url = `${SITE_URL}${PATH}/${guide.slug}`;
  const related = guide.related.map(guideEnBySlug).filter(Boolean);

  return (
    <>
      <article className="article" aria-labelledby="article-title">
        <Seo
          lang="en"
          title={guide.seoTitle}
          description={guide.excerpt}
          path={`${PATH}/${guide.slug}`}
          type="article"
          jsonLd={{
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: guide.title,
            description: guide.excerpt,
            inLanguage: 'en',
            datePublished: guide.date,
            author: { '@type': 'Person', name: 'Michał Pakuła' },
            publisher: { '@id': `${SITE_URL}/#firma` },
            mainEntityOfPage: url,
          }}
        />
        <header className="article__head proof">
          <div className="container">
            <Crumbs current={guide.category} />
            <h1 id="article-title">{guide.title}</h1>
            <p className="label article__meta">
              <time dateTime={guide.date}>{formatDate(guide.date)}</time>
              <span>{guide.category}</span>
            </p>
          </div>
        </header>
        <div className="container article__grid">
          <div className="article__text">
            <p className="lead">{guide.excerpt}</p>
            <ArticleBody content={guide.content} lang="en" />
          </div>
          <aside className="article__aside">
            <p className="label">Read next</p>
            <ul>
              {related.map((item) => (
                <li key={item.slug}>
                  <Link className="link" to={`${PATH}/${item.slug}`}>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link to={PATH} className="link">
              All guides
            </Link>
          </aside>
        </div>
      </article>
      <GuideForm key={guide.slug} id="contact" lang="en" {...guide.form} location={`Guide (EN): ${guide.slug}`} />
    </>
  );
};

export default EnglishGuide;
