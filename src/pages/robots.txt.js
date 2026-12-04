const sitemapUrl = new URL('/sitemap.xml', import.meta.env.SITE).toString();

export function GET() {
  return new Response(`User-agent: *
Allow: /
Disallow: /diicsacv.com/

Sitemap: ${sitemapUrl}
`, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
    },
  });
}
