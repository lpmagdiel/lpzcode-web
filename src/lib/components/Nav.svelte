<script lang="ts">
	import { browser } from '$app/environment';
	import { onMount } from 'svelte';
	import { dict } from '$lib/i18n';
	import { portfolio } from '$lib/data/portfolio';
	import ThemeToggle from './ThemeToggle.svelte';
	import LangToggle from './LangToggle.svelte';

	let scrolled = $state(false);
	let menuOpen = $state(false);
	let d = $derived($dict);

	onMount(() => {
		const onScroll = () => {
			scrolled = window.scrollY > 24;
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	function onKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') menuOpen = false;
	}

	function go(id: string) {
		menuOpen = false;
		const el = document.getElementById(id);
		if (!el) return;
		el.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}
</script>

<svelte:window onkeydown={onKeydown} />

<header class={['nav', { scrolled, open: menuOpen }]}>
	<div class="container nav-inner">
		<a href="#top" class="brand" onclick={(e) => { e.preventDefault(); go('top'); }}>
			<span class="brand-mark">l</span>
			<span class="brand-name">{portfolio.person.handle}</span>
		</a>

		<nav class="links" aria-label={d.nav.label}>
			<button type="button" class="link mono" onclick={() => go('work')}>{d.nav.work}</button>
			<button type="button" class="link mono" onclick={() => go('about')}>{d.nav.about}</button>
			<button type="button" class="link mono" onclick={() => go('skills')}>{d.nav.skills}</button>
			<button type="button" class="link mono" onclick={() => go('contact')}>{d.nav.contact}</button>
		</nav>

		<div class="controls">
			<LangToggle />
			<ThemeToggle />
		</div>

		<button
			type="button"
			class="menu-btn"
			aria-expanded={menuOpen}
			aria-label={menuOpen ? d.a11y.closeMenu : d.a11y.openMenu}
			onclick={() => (menuOpen = !menuOpen)}
		>
			<span class={['bar', { open: menuOpen }]}></span>
			<span class={['bar', { open: menuOpen }]}></span>
		</button>
	</div>

	{#if menuOpen}
		<div class="mobile-menu">
			<div class="container">
				<button type="button" class="mobile-link" onclick={() => go('work')}>{d.nav.work}</button>
				<button type="button" class="mobile-link" onclick={() => go('about')}>{d.nav.about}</button>
				<button type="button" class="mobile-link" onclick={() => go('skills')}>{d.nav.skills}</button>
				<button type="button" class="mobile-link" onclick={() => go('contact')}>{d.nav.contact}</button>
				<div class="mobile-controls">
					<LangToggle />
					<ThemeToggle />
				</div>
			</div>
		</div>
	{/if}
</header>

<style>
	.nav {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: var(--z-nav);
		padding-block: var(--space-sm);
		transition:
			background var(--dur-fast) var(--ease-soft),
			border-color var(--dur-fast) var(--ease-soft),
			padding var(--dur-fast) var(--ease-soft);
		border-bottom: 1px solid transparent;
	}

	.nav.open {
		background: var(--color-bg);
	}

	.nav.scrolled:not(.open) {
		background: color-mix(in oklab, var(--color-bg) 85%, transparent);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		border-bottom-color: var(--color-line);
		padding-block: var(--space-xs);
	}

	.nav-inner {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		gap: var(--space-md);
	}

	.brand {
		display: inline-flex;
		align-items: baseline;
		gap: var(--space-xs);
		font-family: var(--font-display);
		font-size: 1.125rem;
		letter-spacing: var(--tracking-tight);
		color: var(--color-fg);
	}

	.brand-mark {
		display: inline-grid;
		place-items: center;
		width: 28px;
		height: 28px;
		background: var(--color-accent);
		color: var(--color-on-accent);
		font-family: var(--font-display);
		font-size: 1rem;
		font-style: italic;
		border-radius: var(--radius);
		line-height: 1;
	}

	.brand-name {
		font-family: var(--font-mono);
		font-size: var(--fs-mono);
		text-transform: uppercase;
		letter-spacing: var(--tracking-wide);
		color: var(--color-fg-soft);
	}

	.links {
		display: flex;
		gap: var(--space-md);
		justify-content: center;
	}

	.link {
		position: relative;
		padding: var(--space-2xs) 0;
		color: var(--color-fg-soft);
		transition: color var(--dur-fast) var(--ease-soft);
	}

	.link::after {
		content: '';
		position: absolute;
		left: 0;
		bottom: 0;
		width: 0;
		height: 1px;
		background: var(--color-accent);
		transition: width var(--dur-fast) var(--ease-soft);
	}

	.link:hover {
		color: var(--color-fg);
	}

	.link:hover::after {
		width: 100%;
	}

	.controls {
		display: flex;
		gap: var(--space-md);
		justify-content: flex-end;
		align-items: center;
	}

	.menu-btn {
		display: none;
		flex-direction: column;
		gap: 5px;
		padding: var(--space-xs);
		justify-self: end;
	}

	.bar {
		display: block;
		width: 22px;
		height: 1.5px;
		background: var(--color-fg);
		transition: transform var(--dur-fast) var(--ease-soft);
	}

	.bar.open:first-child {
		transform: translateY(3.5px) rotate(45deg);
	}
	.bar.open:last-child {
		transform: translateY(-3.5px) rotate(-45deg);
	}

	.mobile-menu {
		position: absolute;
		top: 100%;
		left: 0;
		right: 0;
		background: var(--color-bg);
		border-bottom: 1px solid var(--color-line);
		padding-block: var(--space-lg);
	}

	.mobile-link {
		display: block;
		width: 100%;
		text-align: left;
		padding: var(--space-md) 0;
		font-family: var(--font-display);
		font-size: var(--fs-h2);
		letter-spacing: var(--tracking-tight);
		color: var(--color-fg);
		border-bottom: 1px solid var(--color-line);
	}

	.mobile-controls {
		display: flex;
		gap: var(--space-lg);
		margin-top: var(--space-lg);
	}

	@media (max-width: 768px) {
		.links,
		.controls {
			display: none;
		}
		.menu-btn {
			display: flex;
		}
		.nav-inner {
			grid-template-columns: 1fr auto;
		}
	}
</style>