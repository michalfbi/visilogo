import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fetchBlogPosts } from '../lib/blogApi';
import { fallbackBlogPosts } from '../data/blogPosts';
import { CtaBand, PageHead } from './studio/ui';
import Seo from './Seo';
import { nb } from '../lib/typo';

export const formatDate = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
};

const Blog = () => {
  // Local articles render on the first pass, so the prerendered page and the hydrated one match.
  const [posts, setPosts] = useState(fallbackBlogPosts);
  const loading = false;

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setPosts(await fetchBlogPosts());
      } catch (error) {
        console.error('Failed to resolve blog posts', error);
      }
    };

    loadPosts();
  }, []);

  return (
    <>
      <Seo
        title="Poradnik: strony internetowe bez żargonu | VisiLogo"
        description="Co zrobić, gdy strona nie działa, formularz nie wysyła wiadomości albo nie ma jej w Google, i ile to kosztuje. Poradniki krok po kroku dla właścicieli firm."
        path="/blog"
      />
      <PageHead
        crumbs={[{ label: 'Poradnik' }]}
        title="Poradnik: strony internetowe bez żargonu"
        lead="Co zrobić, gdy strona przestaje działać, jak odzyskać do niej dostęp i ile co kosztuje. Krok po kroku, z kolejnością, w której warto sprawdzać."
        wide
      />

      <section id="blog" className="section section--s" aria-label="Artykuły">
        <div className="container">
          {loading ? (
            <div className="loader" role="status" aria-label="Ładowanie artykułów">
              <span />
            </div>
          ) : posts.length > 0 ? (
            <ol className="posts">
              {posts.map((post, index) => (
                <li key={post._id || post.slug} className={index === 0 ? 'post post--lead' : 'post'}>
                  <Link to={`/blog/${post.slug}`} className="post__link">
                    <span className="post__meta label">
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                      <span>{post.category}</span>
                    </span>
                    <span className="post__body">
                      <h2>{nb(post.title)}</h2>
                      <p>{nb(post.excerpt)}</p>
                    </span>
                    <ArrowUpRight className="post__arrow" size={22} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <div className="empty">
              <h2>Artykuły są chwilowo niedostępne</h2>
              <p className="ink-2">Sprawdź ponownie za chwilę lub skontaktuj się z nami bezpośrednio.</p>
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
};

export default Blog;
