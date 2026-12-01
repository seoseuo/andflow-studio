export const dynamic = 'force-static';
import { siteUrl } from '../config/site';
export default function robots() { return { rules: { userAgent: '*', allow: '/' }, sitemap: `${siteUrl}/sitemap.xml` }; }
