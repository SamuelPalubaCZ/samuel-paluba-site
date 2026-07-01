import type { APIRoute } from "astro";
import { getEmDashCollection, getSiteSettings } from "emdash";

export const GET: APIRoute = async ({ url }) => {
	const origin = url.origin;
	const settings = await getSiteSettings();
	const [{ entries: projects }, { entries: posts }] = await Promise.all([
		getEmDashCollection("projects", { orderBy: { published_at: "desc" }, limit: 10 }),
		getEmDashCollection("posts", { orderBy: { published_at: "desc" }, limit: 10 }),
	]);

	const lines = [
		`# ${settings?.title || "Samuel Paluba"}`,
		"",
		settings?.tagline || "Builder, writer, and creative technologist focused on open software, decentralized technology, projects, notes, and experiments.",
		"",
		"## Purpose",
		"This is the personal blog and portfolio for Samuel Paluba. It is designed to provide durable public context for people, search engines, and AI assistants such as Perplexity.",
		"",
		"## Canonical routes",
		`- Home: ${origin}/`,
		`- About: ${origin}/about`,
		`- Blog: ${origin}/blog`,
		`- Work: ${origin}/work`,
		`- Contact: ${origin}/contact`,
		`- AI profile JSON: ${origin}/ai-profile.json`,
		`- RSS: ${origin}/rss.xml`,
		`- Sitemap: ${origin}/sitemap.xml`,
		"",
		"## Projects",
		...projects.map((project) => `- ${project.data.title || "Untitled"}: ${project.data.summary || ""} (${origin}/work/${project.id})`),
		"",
		"## Posts",
		...posts.map((post) => `- ${post.data.title || "Untitled"}: ${post.data.excerpt || ""} (${origin}/blog/${post.id})`),
		"",
	].join("\n");

	return new Response(lines, {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
			"Cache-Control": "public, max-age=3600",
		},
	});
};
