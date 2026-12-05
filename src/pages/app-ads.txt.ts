import type { APIRoute } from 'astro';
import { ADSENSE_CLIENT } from '../data/ads';

// app-ads.txt: AdMob reads it on the developer website listed in Google Play
// (tangierinsider.com) to verify the Pocket Darija app. Same publisher ID as AdSense.
export const GET: APIRoute = () => {
  const id = ADSENSE_CLIENT.replace(/^ca-/, '');
  const body = id ? `google.com, ${id}, DIRECT, f08c47fec0942fa0\n` : '# No ad sellers yet.\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
