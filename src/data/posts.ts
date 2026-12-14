import { getCollection, type CollectionEntry } from 'astro:content';

// Drafts show while you work on your own computer and are left out of the live site.
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export const readingTime = (post: CollectionEntry<'blog'>) =>
  `${Math.max(1, Math.round((post.body ?? '').split(/\s+/).length / 220))} min read`;
