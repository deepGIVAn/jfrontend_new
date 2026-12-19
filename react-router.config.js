import { getPrerenderPaths } from "./scripts/prerender-paths.mjs";

/** @type {import("@react-router/dev/config").Config} */
export default {
	// Static export: no Node server in production. Every public page is written to an
	// .html file at build time; signed-in areas are client-rendered from __spa-fallback.html.
	ssr: false,
	prerender: {
		paths: async ({ getStaticPaths }) => getPrerenderPaths(getStaticPaths()),
		concurrency: 6,
	},
};
