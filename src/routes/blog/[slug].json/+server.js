import getFaunaposts from "../../blog/_faunaposts.js";

export async function GET({ params }) {
	const lookup = new Map();
	const faunaposts = await getFaunaposts();
	for (const post of faunaposts) {
		lookup.set(post.slug, JSON.stringify(post));
	}
	if (lookup.has(params.slug)) {
		return new Response(lookup.get(params.slug), {
			status: 200,
			headers: { "Content-Type": "application/json" },
		});
	}
	return new Response(JSON.stringify({ message: "Not found" }), {
		status: 404,
		headers: { "Content-Type": "application/json" },
	});
}
