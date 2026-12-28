import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const entries = await getCollection('docs');
  const base = import.meta.env.BASE_URL;
  return new Response(JSON.stringify({
    name: 'Hertz documentation',
    version: '0.0.5',
    release: 'https://github.com/hertz-language/hertz/releases/tag/v0.0.5',
    generated_at: new Date().toISOString(),
    docs: entries.map((doc) => ({
      slug: doc.id,
      title: doc.data.title,
      summary: doc.data.summary,
      status: doc.data.status,
      section: doc.data.section,
      url: 'https://hertz-language.github.io' + base + 'docs/' + (doc.id === 'index' ? '' : doc.id + '/'),
      content: doc.body ?? '',
    })),
  }, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=900',
    },
  });
};
