import type { APIRoute } from "astro";
import { getEmDashCollection } from "emdash";

export const GET: APIRoute = async ({ url }) => {
	const origin = url.origin;
	const [{ entries: projects }, { entries: posts }] = await Promise.all([
		getEmDashCollection("projects", { orderBy: { published_at: "desc" }, limit: 100 }),
		getEmDashCollection("posts", { orderBy: { published_at: "desc" }, limit: 100 }),
	]);

	const staticRoutes = ["/", "/about", "/blog", "/work", "/contact", "/ai-profile.json", "/llms.txt"];
	const urls = [
		...staticRoutes.map((path) => `${origin}${path}`),
		...projects.map((project) => `${origin}/work/${project.id}`),
		...posts.map((post) => `${origin}/blog/${post.id}`),
	];

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `  <url><loc>${escapeXml(loc)}</loc></url>`).join("\n")}
</urlset>`;

	return new Response(body, {
		headers: {
			"Content-Type": "application/xml; charset=utf-8",
			"Cache-Control": "public, max-age=3600",
		},
	});
};

function escapeXml(value: string): string {
	return value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");
}
