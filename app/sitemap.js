export const dynamic = 'force-static';
import { siteUrl, pages } from '../config/site';
export default function sitemap() { return Object.entries(pages).filter(([key]) => key !== 'estimate').map(([, { path }]) => ({ url: `${siteUrl}${path}` })); }
