import type { APIRoute } from 'astro';
export const GET: APIRoute = () => new Response(JSON.stringify({ status:'ok', service:'hertz-website', docs:`${import.meta.env.BASE_URL}api/docs.json`, language_status:`${import.meta.env.BASE_URL}api/status.json` }), { headers:{'Content-Type':'application/json'} });
