export const dynamic = 'force-static';
import { siteUrl, pages } from '../config/site';
export default function sitemap() { return Object.values(pages).map(({ path }) => ({ url: `${siteUrl}${path}` })); }
