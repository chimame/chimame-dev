import { getCollection, type CollectionEntry } from 'astro:content';

export async function getLiveries() {
  const entries = await getCollection('liveries');

  return entries.sort((a, b) =>
    Number(a.data.sample) - Number(b.data.sample) ||
    (b.data.publishedAt ?? '').localeCompare(a.data.publishedAt ?? '') ||
    a.id.localeCompare(b.id)
  );
}

export function getLatestLivery(liveries: readonly CollectionEntry<'liveries'>[]) {
  return liveries.find(({ data }) => !data.sample)?.data;
}
