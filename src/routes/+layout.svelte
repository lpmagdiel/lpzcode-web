<script lang="ts">
	import '../app.css';
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { initLenis, destroyLenis } from '$lib/stores/lenis';
	import { dict } from '$lib/i18n';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';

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
	<title>{$dict.meta.title}</title>
	<meta name="description" content={$dict.meta.description} />
	<link rel="canonical" href="https://lpzcode.online/" />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://lpzcode.online/" />
	<meta property="og:title" content={$dict.meta.title} />
	<meta property="og:description" content={$dict.meta.description} />
	<meta property="og:image" content="https://lpzcode.online/og.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<a href="#main" class="skip-link">{$dict.nav.skip}</a>

<Nav />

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
		color: var(--color-on-accent);
		padding: var(--space-2xs) var(--space-sm);
		z-index: var(--z-skip);
	}

	main {
		display: block;
	}
</style>