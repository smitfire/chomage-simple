import getFaunaposts from "../blog/_faunaposts.js";

export async function GET() {
	const faunaposts = await getFaunaposts();
	const contents = faunaposts.map((post) => ({
		title: post.title,
		slug: post.slug,
	}));
	return new Response(JSON.stringify(contents), {
		status: 200,
		headers: { "Content-Type": "application/json" },
	});
}
