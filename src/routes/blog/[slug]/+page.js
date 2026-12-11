import { error } from "@sveltejs/kit";

export async function load({ params, fetch }) {
	const res = await fetch(`/blog/${params.slug}.json`);
	const data = await res.json();
	if (res.ok) {
		return { post: data };
	}
	error(res.status, data.message ?? "Not found");
}
