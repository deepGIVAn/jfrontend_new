export function loader({ request }) {
	const robotText = `User-agent: *
Disallow: /admin/
Disallow: /build/
Disallow: /demo/
Disallow: /fonts/
Disallow: /web/
Allow: /

Sitemap: ${new URL("/sitemap.xml", request.url).href}`;

	return new Response(robotText, {
		status: 200,
		headers: {
			"Content-Type": "text/plain",
		},
	});
}