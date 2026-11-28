import { fallbackBlogPosts, getFallbackBlogPostBySlug } from '../data/blogPosts';

/*
 * Articles ship with the site (data/blogPosts.js). A backend is asked only when
 * REACT_APP_BACKEND_URL is set at build time; without it nothing is fetched.
 */
const apiBase = () => {
  const envBase = process.env.REACT_APP_BACKEND_URL?.trim();
  return envBase ? `${envBase.replace(/\/+$/, '')}/api` : null;
};

const getJson = async (url) => {
  const response = await fetch(url, { signal: AbortSignal.timeout(6000) });
  if (!response.ok) throw new Error(`Blog API returned ${response.status}`);
  return response.json();
};

export const fetchBlogPosts = async () => {
  const base = apiBase();
  if (base) {
    try {
      const data = await getJson(`${base}/blog`);
      if (Array.isArray(data) && data.length > 0) return data;
    } catch (error) {
      console.warn('Blog API unavailable', error);
    }
  }
  return fallbackBlogPosts;
};

export const fetchBlogPostBySlug = async (slug) => {
  const base = apiBase();
  if (base) {
    try {
      const post = await getJson(`${base}/blog/${slug}`);
      if (post && typeof post === 'object' && !Array.isArray(post) && post.title && post.slug) return post;
    } catch (error) {
      console.warn('Blog post API unavailable', error);
    }
  }
  return getFallbackBlogPostBySlug(slug);
};
