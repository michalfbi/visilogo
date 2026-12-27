import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Seo from './Seo';
import { fetchBlogPostBySlug } from '../lib/blogApi';
import { getFallbackBlogPostBySlug } from '../data/blogPosts';
import { formatDate } from './Blog';
import ArticleBody from './ArticleBody';
import GuideForm from './GuideForm';
import { Crumbs } from './studio/ui';
import { crumbSchema } from '../lib/schema';
import { nb } from '../lib/typo';

/* Guides and pages to read next: other articles by slug. */
const Related = ({ slugs = [] }) => {
  const posts = slugs.map(getFallbackBlogPostBySlug).filter(Boolean);
  if (!posts.length) return null;
  return (
    <>
      <p className="label">Czytaj dalej</p>
      <ul>
        {posts.map((item) => (
          <li key={item.slug}>
            <Link className="link" to={`/blog/${item.slug}`}>
              {nb(item.title)}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
};

const DEFAULT_FORM = {
  title: 'Masz podobny problem ze stroną?',
  text: 'Podaj adres i napisz, co się dzieje. Sprawdzimy stronę bezpłatnie i powiemy, co warto zrobić i ile to kosztuje.',
  need: 'Pytanie z poradnika',
};

const BlogPost = () => {
  const { slug } = useParams();
  // The local article renders on the first pass, so the prerendered page and the hydrated one match.
  const local = getFallbackBlogPostBySlug(slug);
  const [post, setPost] = useState(local);
  const [loading, setLoading] = useState(!local);
  const [error, setError] = useState(false);

  useEffect(() => {
    const loadPost = async () => {
      try {
        const resolvedPost = await fetchBlogPostBySlug(slug);

        if (!resolvedPost) {
          setError(true);
          setPost(null);
          return;
        }

        setPost(resolvedPost);
        setError(false);
      } catch (err) {
        console.error('Failed to resolve blog post', err);
        setError(true);
        setPost(null);
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [slug]);

  if (loading) {
    return (
      <div className="loader" role="status" aria-label="Ładowanie artykułu">
        <span />
      </div>
    );
  }

  if (error || !post) {
    return (
      <section className="section">
        <div className="container empty">
          <Seo title="Nie znaleźliśmy tego artykułu | VisiLogo" description="Artykuł mógł zostać przeniesiony albo usunięty." path="/blog" noindex />
          <h1>Nie znaleźliśmy tego artykułu</h1>
          <p className="ink-2">Mógł zostać przeniesiony albo usunięty.</p>
          <Link to="/blog" className="btn crop">
            Wróć do bloga
          </Link>
        </div>
      </section>
    );
  }

  const url = `https://visilogo.com/blog/${post.slug}`;
  const shares = [
    ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`],
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`],
    ['X', `https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`],
  ];

  return (
    <>
      <article className="article" aria-labelledby="article-title">
        <Seo
          title={post.seoTitle || `${post.title} | VisiLogo`}
          description={post.excerpt}
          path={`/blog/${post.slug}`}
          type="article"
          jsonLd={[
            {
              '@context': 'https://schema.org',
              '@type': 'Article',
              headline: post.title,
              description: post.excerpt,
              datePublished: post.date,
              author: { '@type': 'Person', name: 'Michał Pakuła' },
              publisher: { '@id': 'https://visilogo.com/#firma' },
              mainEntityOfPage: url,
            },
            crumbSchema([
              { name: 'Poradnik', path: '/blog' },
              { name: post.title, path: `/blog/${post.slug}` },
            ]),
          ]}
        />

        <header className="article__head proof">
          <div className="container">
            <Crumbs items={[{ label: 'Poradnik', to: '/blog' }, { label: post.category }]} />
            <h1 id="article-title">{nb(post.title)}</h1>
            <p className="label article__meta">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>{post.category}</span>
            </p>
          </div>
        </header>

        <div className="container article__grid">
          <div className="article__text">
            <p className="lead">{nb(post.excerpt)}</p>
            <ArticleBody content={post.content} />
          </div>
          <aside className="article__aside">
            <Related slugs={post.related} />
            <p className="label">Udostępnij</p>
            <ul>
              {shares.map(([name, href]) => (
                <li key={name}>
                  <a className="link" href={href} target="_blank" rel="noopener noreferrer">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
            <Link to="/blog" className="link">
              Wszystkie artykuły
            </Link>
          </aside>
        </div>
      </article>
      <GuideForm key={post.slug} {...(post.form || DEFAULT_FORM)} location={`Poradnik: ${post.slug}`} />
    </>
  );
};

export default BlogPost;
