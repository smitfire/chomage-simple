<script>
	import "../assets/global.css";
	import { page } from "$app/state";
	import Nav from "../components/Nav.svelte";

	let { children } = $props();
	let segment = $derived(page.url.pathname.split("/")[1] || undefined);
</script>

<style>
	main {
		position: relative;
		max-width: 56em;
		background-color: white;
		padding: 2em;
		margin: 0 auto;
		box-sizing: border-box;
	}
</style>

<Nav {segment} />

<main>
	{@render children()}
</main>
