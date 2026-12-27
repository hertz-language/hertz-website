import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
export const GET: APIRoute = async ({ site }) => {
  const docs = await getCollection('docs');
  const base = import.meta.env.BASE_URL;
  const urls = ['','architecture/','contributors/','downloads/','issues/','playground/','migration/','status/','docs/',...docs.filter(x=>x.id!=='index').map(x=>`docs/${x.id}/`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(path=>`<url><loc>${new URL(`${base}${path}`,site).href}</loc></url>`).join('')}</urlset>`;
  return new Response(xml,{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public, max-age=3600'}});
};
