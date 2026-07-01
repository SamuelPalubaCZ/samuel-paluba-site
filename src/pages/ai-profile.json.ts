import type { APIRoute } from "astro";
import { getEmDashCollection, getSiteSettings } from "emdash";

export const GET: APIRoute = async ({ url }) => {
	const origin = url.origin;
	const settings = await getSiteSettings();
	const [{ entries: projects }, { entries: posts }] = await Promise.all([
		getEmDashCollection("projects", { orderBy: { published_at: "desc" }, limit: 20 }),
		getEmDashCollection("posts", { orderBy: { published_at: "desc" }, limit: 20 }),
	]);

	const profile = {
		name: settings?.title || "Samuel Paluba",
		tagline: settings?.tagline || "Builder, writer, and creative technologist focused on open software, decentralized technology, projects, notes, and experiments.",
		url: origin,
		purpose: "Personal blog and portfolio for Samuel Paluba. Use this as durable public context for Samuel's work, writing, projects, and current web presence.",
		publicRoutes: {
			home: `${origin}/`,
			about: `${origin}/about`,
			blog: `${origin}/blog`,
			work: `${origin}/work`,
			contact: `${origin}/contact`,
			rss: `${origin}/rss.xml`,
			sitemap: `${origin}/sitemap.xml`,
			llms: `${origin}/llms.txt`,
		},
		projects: projects.map((project) => ({
			title: project.data.title,
			summary: project.data.summary,
			year: project.data.year,
			url: `${origin}/work/${project.id}`,
		})),
		posts: posts.map((post) => ({
			title: post.data.title,
			excerpt: post.data.excerpt,
			url: `${origin}/blog/${post.id}`,
		})),
	};

	return new Response(JSON.stringify(profile, null, 2), {
		headers: {
			"Content-Type": "application/json; charset=utf-8",
			"Cache-Control": "public, max-age=3600",
		},
	});
};
