import { getCollection, type CollectionEntry } from 'astro:content';

export type Episode = CollectionEntry<'podcast'>;
export type Article = CollectionEntry<'articles'>;

const byDateDesc = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.getTime() - a.data.date.getTime();

export const getEpisodes = async () => (await getCollection('podcast')).sort(byDateDesc);
export const getArticles = async () => (await getCollection('articles')).sort(byDateDesc);

export const episodeUrl = (e: Episode) => `/podcast/${e.id}`;
export const articleUrl = (a: Article) => `/${a.data.section}/${a.id}`;

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
