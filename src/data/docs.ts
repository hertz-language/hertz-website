import { getCollection, type CollectionEntry } from 'astro:content';
export type DocEntry = CollectionEntry<'docs'>['data'] & { slug: string; body: string };
export async function getDocs(): Promise<DocEntry[]> {
  const entries = await getCollection('docs');
  return entries.map(entry => ({ ...entry.data, slug: entry.id, body: entry.body ?? '' }));
}
