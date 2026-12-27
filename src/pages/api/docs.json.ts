import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
export const GET: APIRoute = async () => {
  const entries = await getCollection('docs');
  return new Response(JSON.stringify({ name: 'Hertz documentation', version: '0.0.3', generated_at: new Date().toISOString(), docs: entries.map(doc => ({ slug: doc.id, title: doc.data.title, summary: doc.data.summary, status: doc.data.status, section: doc.data.section, url: `https://hertz-language.github.io/docs/${doc.id === 'index' ? '' : `${doc.id}/`}`, content: doc.body ?? '' })) }, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300, s-maxage=900' } });
};
