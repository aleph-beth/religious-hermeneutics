import type { APIContext } from 'astro';
import { feed } from '../../lib/feed';
import { LANGS, type Lang } from '../../lib/i18n';

export const getStaticPaths = () => LANGS.map(lang => ({ params: { lang } }));
export const GET = (context: APIContext) => feed(context, context.params.lang as Lang);
