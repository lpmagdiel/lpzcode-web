<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { dict } from '$lib/i18n';
	import { loadGSAP, prefersReducedMotion, splitText } from '$lib/utils/motion';

	let title1El: HTMLElement | undefined = $state();
	let title2El: HTMLElement | undefined = $state();
	let titleEmEl: HTMLElement | undefined = $state();
	let subtitleEl: HTMLElement | undefined = $state();
	let ctaEl: HTMLElement | undefined = $state();
	let eyebrowEl: HTMLElement | undefined = $state();
	let scrollHintEl: HTMLElement | undefined = $state();

	let d = $derived($dict);

	let cleanup: (() => void) | undefined;

	onMount(async () => {
		if (!browser || prefersReducedMotion()) return;

		const lib = await loadGSAP();
		if (!lib) return;
		const { gsap } = lib;

		const splits: Array<{ destroy(): void }> = [];
		if (title1El) splits.push(splitText(title1El, { type: 'chars' }));
		if (title2El) splits.push(splitText(title2El, { type: 'chars' }));

		const title1Chars = title1El?.querySelectorAll('.char');
		const title2Chars = title2El?.querySelectorAll('.char');
		if (title1Chars?.length) gsap.set(title1Chars, { y: '110%', opacity: 0 });
		if (title2Chars?.length) gsap.set(title2Chars, { y: '110%', opacity: 0 });
		if (eyebrowEl) gsap.set(eyebrowEl, { opacity: 0, y: 20 });
		if (subtitleEl) gsap.set(subtitleEl, { opacity: 0, y: 20 });
		if (ctaEl) gsap.set(ctaEl.children, { opacity: 0, y: 16 });
		if (scrollHintEl) gsap.set(scrollHintEl, { opacity: 0 });

		const tl = gsap.timeline({ delay: 0.1 });

		if (eyebrowEl) {
			tl.to(eyebrowEl, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 0);
		}

		if (title1Chars?.length) {
			tl.to(
				title1Chars,
				{ y: 0, opacity: 1, duration: 0.9, stagger: 0.025, ease: 'power3.out' },
				0.1
			);
		}

		if (title2Chars?.length) {
			tl.to(
				title2Chars,
				{ y: 0, opacity: 1, duration: 0.9, stagger: 0.025, ease: 'power3.out' },
				0.25
			);
		}

		if (subtitleEl) {
			tl.to(subtitleEl, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0.6);
		}

		if (ctaEl) {
			tl.to(
				ctaEl.children,
				{ opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' },
				0.75
			);
		}

		if (scrollHintEl) {
			tl.to(scrollHintEl, { opacity: 1, duration: 0.6 }, 1.2);
		}

		cleanup = () => {
			splits.forEach((s) => s.destroy());
			tl.kill();
		};
	});

	onDestroy(() => {
		cleanup?.();
	});
</script>

<section id="top" class="hero" aria-labelledby="hero-title">
	<div class="container hero-inner">
		<div class="eyebrow mono" bind:this={eyebrowEl}>{d.hero.eyebrow}</div>

		<h1 id="hero-title" class="title">
			<span class="line"><span bind:this={title1El}>{d.hero.title1}</span></span>
			<span class="line"><span bind:this={title2El}>{d.hero.title2}</span><em bind:this={titleEmEl} class="em">{d.hero.title2em}</em></span>
		</h1>

		<p class="subtitle" bind:this={subtitleEl}>
			{d.hero.subtitle}
		</p>

		<div class="cta" bind:this={ctaEl}>
			<a href="#work" class="btn primary">{d.hero.ctaWork}</a>
			<a href="#contact" class="btn ghost">{d.hero.ctaContact}</a>
		</div>

		<div class="scroll-hint mono" bind:this={scrollHintEl}>
			<span class="dot"></span>
			Scroll
		</div>
	</div>
</section>

<style>
	.hero {
		position: relative;
		min-height: 100svh;
		display: flex;
		align-items: center;
		padding-top: var(--space-3xl);
		padding-bottom: var(--space-xl);
	}

	.hero-inner {
		display: flex;
		flex-direction: column;
		gap: var(--space-lg);
	}

	.eyebrow {
		color: var(--color-muted);
		display: inline-flex;
		align-items: center;
		gap: var(--space-sm);
	}

	.eyebrow::before {
		content: '';
		display: inline-block;
		width: 32px;
		height: 1px;
		background: var(--color-accent);
	}

	.title {
		font-family: var(--font-display);
		font-size: var(--fs-display);
		line-height: 0.95;
		letter-spacing: -0.04em;
		font-weight: 400;
	}

	.line {
		display: block;
		overflow: hidden;
	}

	.line > span {
		display: inline-block;
	}

	.em {
		display: inline-block;
		font-style: italic;
		color: var(--color-accent);
		font-weight: 400;
		margin-left: 0.2em;
		transform-origin: left center;
	}

	.subtitle {
		max-width: 52ch;
		font-size: var(--fs-h3);
		line-height: 1.4;
		color: var(--color-fg-soft);
		font-weight: 300;
	}

	.cta {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-md);
		margin-top: var(--space-md);
	}

	.btn {
		display: inline-flex;
		align-items: center;
		gap: var(--space-xs);
		padding: var(--space-sm) var(--space-md);
		font-family: var(--font-mono);
		font-size: var(--fs-mono);
		text-transform: uppercase;
		letter-spacing: var(--tracking-wide);
		border-radius: var(--radius);
		border: 1px solid transparent;
		transition:
			background var(--dur-fast) var(--ease-soft),
			color var(--dur-fast) var(--ease-soft),
			border-color var(--dur-fast) var(--ease-soft),
			transform var(--dur-fast) var(--ease-soft);
	}

	.btn.primary {
		background: var(--color-accent);
		color: var(--color-bg);
	}

	.btn.primary:hover {
		background: var(--color-accent-soft);
		transform: translateY(-2px);
	}

	.btn.ghost {
		border-color: var(--color-line-strong);
		color: var(--color-fg-soft);
	}

	.btn.ghost:hover {
		color: var(--color-fg);
		border-color: var(--color-fg);
		transform: translateY(-2px);
	}

	.scroll-hint {
		position: absolute;
		bottom: var(--space-xl);
		left: var(--gutter);
		display: inline-flex;
		align-items: center;
		gap: var(--space-xs);
		color: var(--color-muted);
		font-size: var(--fs-mono);
		text-transform: uppercase;
		letter-spacing: var(--tracking-wide);
	}

	.scroll-hint .dot {
		width: 6px;
		height: 6px;
		background: var(--color-accent);
		border-radius: 50%;
		animation: pulse 2s ease-in-out infinite;
	}

	@keyframes pulse {
		0%, 100% { opacity: 1; transform: scale(1); }
		50% { opacity: 0.4; transform: scale(0.8); }
	}

	@media (max-width: 768px) {
		.hero {
			padding-top: var(--space-2xl);
		}
		.subtitle {
			font-size: var(--fs-body);
		}
		.scroll-hint {
			position: static;
			margin-top: var(--space-lg);
		}
	}
</style>