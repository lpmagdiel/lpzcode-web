<script lang="ts">
	import '../app.css';
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { initLenis, destroyLenis } from '$lib/stores/lenis';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import Cursor from '$lib/components/Cursor.svelte';

	let { children } = $props();

	onMount(() => {
		if (!browser) return;
		initLenis();
	});

	onDestroy(() => {
		if (!browser) return;
		destroyLenis();
	});
</script>

<svelte:head>
	<title>lpzstudio — Portfolio</title>
</svelte:head>

<a href="#work" class="skip-link">Skip to content</a>

<Nav />

<Cursor />

<main id="main">
	{@render children()}
</main>

<Footer />

<style>
	.skip-link {
		position: absolute;
		left: -9999px;
	}
	.skip-link:focus {
		left: var(--gutter);
		top: var(--space-sm);
		background: var(--color-accent);
		color: var(--color-bg);
		padding: var(--space-2xs) var(--space-sm);
		z-index: var(--z-cursor);
	}

	main {
		display: block;
	}
</style>