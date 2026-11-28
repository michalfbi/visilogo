import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Seo from './Seo';
import { fetchBlogPostBySlug } from '../lib/blogApi';
import { getFallbackBlogPostBySlug } from '../data/blogPosts';
import { formatDate } from './Blog';
import { Crumbs, CtaBand } from './studio/ui';
import { nb } from '../lib/typo';

/* Blank line = new block. "## " opens a subheading, lines starting with "- " form a list. */
const ArticleBody = ({ content }) =>
  String(content)
    .split(/\n{2,}/)
    .map((block) => {
      const text = block.trim();
      const key = text.slice(0, 32);
      if (text.startsWith('## ')) return <h2 key={key}>{nb(text.slice(3))}</h2>;
      const lines = text.split('\n');
      if (lines.every((line) => line.startsWith('- '))) {
        return (
          <ul key={key}>
            {lines.map((line) => (
              <li key={line}>{nb(line.slice(2))}</li>
            ))}
          </ul>
        );
      }
      return <p key={key}>{nb(text)}</p>;
    });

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
          title={`${post.title} | VisiLogo`}
          description={post.excerpt}
          path={`/blog/${post.slug}`}
          type="article"
          jsonLd={{
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            author: { '@type': 'Person', name: 'Michał Pakuła' },
            publisher: { '@id': 'https://visilogo.com/#firma' },
            mainEntityOfPage: url,
          }}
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
      <CtaBand />
    </>
  );
};

export default BlogPost;
