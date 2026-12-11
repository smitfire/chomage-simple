export async function load({ fetch }) {
	const r = await fetch("/blog.json");
	const posts = r.ok ? await r.json() : [];
	return { posts };
}
