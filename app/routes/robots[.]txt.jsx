export function loader({ request }) {
	const robotText = `User-agent: *
Disallow: /admin/
Disallow: /build/
Disallow: /demo/
Disallow: /fonts/
Disallow: /web/
Disallow: /404
Disallow: /404.html
Disallow: /page-not-found
Disallow: /error
Allow: /

Sitemap: https://jeromejoseph.com/sitemap.xml`;

	return new Response(robotText, {
		status: 200,
		headers: {
			"Content-Type": "text/plain",
		},
	});
}