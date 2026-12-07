import { blogs, blogTopics } from '../data/blogs.data.js';
import { ApiError } from '../utils/ApiError.js';

const sortNewest = (items) =>
  [...items].sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

export function getBlogs({ category, search } = {}) {
  let results = sortNewest(blogs);

  if (category && category !== 'All Posts') {
    results = results.filter((post) => post.category === category);
  }

  if (search) {
    const query = search.trim().toLowerCase();
    results = results.filter((post) =>
      [post.title, post.excerpt, post.category, ...post.tags]
        .join(' ')
        .toLowerCase()
        .includes(query)
    );
  }

  const featured = blogs.find((post) => post.featured) || null;
  const categories = ['All Posts', ...new Set(blogs.map((post) => post.category))];

  return {
    posts: results,
    featured,
    categories,
    topics: blogTopics,
    stats: {
      articles: blogs.length,
      averageReadTime: `${Math.round(blogs.reduce((total, post) => total + post.readingTime, 0) / blogs.length)} min`,
      topics: blogTopics.length,
    },
    total: results.length,
  };
}

export function getBlogBySlug(slug) {
  const ordered = sortNewest(blogs);
  const index = ordered.findIndex((post) => post.slug === slug);
  if (index < 0) throw ApiError.notFound(`No article found with slug "${slug}"`);

  const article = ordered[index];
  const related = ordered
    .filter((post) => post.slug !== slug)
    .map((post) => ({
      post,
      overlap: post.tags.filter((tag) => article.tags.includes(tag)).length,
    }))
    .sort((a, b) => b.overlap - a.overlap)
    .slice(0, 4)
    .map(({ post }) => post);

  return {
    ...article,
    related,
    previous: ordered[index + 1] || null,
    next: ordered[index - 1] || null,
  };
}

export default { getBlogs, getBlogBySlug };
