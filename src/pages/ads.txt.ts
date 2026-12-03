import type { APIRoute } from 'astro';
import { ADSENSE_CLIENT } from '../data/ads';

// ads.txt tells ad buyers which sellers are allowed to sell this site's ad space.
export const GET: APIRoute = () => {
  const id = ADSENSE_CLIENT.replace(/^ca-/, '');
  const body = id ? `google.com, ${id}, DIRECT, f08c47fec0942fa0\n` : '# No ad sellers yet.\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
