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
Disallow: /dashboard
Disallow: /order/
Disallow: /signin
Allow: /
Allow: /llms.txt

# AI & LLM crawlers — full access encouraged
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: cohere-ai
Allow: /

User-agent: Meta-ExternalAgent
Allow: /

User-agent: YouBot
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: https://jeromejoseph.com/sitemap.xml`;

	return new Response(robotText, {
		status: 200,
		headers: {
			"Content-Type": "text/plain",
		},
	});
}