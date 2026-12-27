import type { APIContext } from 'astro';
import { feed } from '../lib/feed';

/** Address known to existing subscribers: the French feed. Each language has its own at /<lang>/rss.xml. */
export const GET = (context: APIContext) => feed(context, 'fr');
