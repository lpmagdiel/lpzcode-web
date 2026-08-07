<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { dict, lang } from '$lib/i18n';
	import { loadGSAP, prefersReducedMotion } from '$lib/utils/motion';
	import { portfolio } from '$lib/data/portfolio';

	let sectionEl: HTMLElement | undefined = $state();
	let eyebrowEl: HTMLElement | undefined = $state();
	let titleEl: HTMLElement | undefined = $state();
	let bodyEls: HTMLElement[] = $state([]);
	let statEls: HTMLElement[] = $state([]);

	let d = $derived($dict);

	let cleanup: (() => void) | undefined;

	onMount(async () => {
		if (!browser || !sectionEl || prefersReducedMotion()) return;

		const lib = await loadGSAP();
		if (!lib) return;
		const { gsap } = lib;

		const ctx = gsap.context(() => {
			if (eyebrowEl) {
				gsap.fromTo(
					eyebrowEl,
					{ opacity: 0, y: 16 },
					{
						opacity: 1,
						y: 0,
						duration: 0.7,
						ease: 'power3.out',
						scrollTrigger: { trigger: eyebrowEl, start: 'top 85%' }
					}
				);
			}

			if (titleEl) {
				gsap.fromTo(
					titleEl,
					{ '--reveal': '100%' } as gsap.TweenVars,
					{
						'--reveal': '0%',
						duration: 1.2,
						ease: 'expo.out',
						scrollTrigger: { trigger: titleEl, start: 'top 80%' }
					} as gsap.TweenVars
				);
			}

			if (bodyEls.length) {
				gsap.fromTo(
					bodyEls,
					{ opacity: 0, y: 30 },
					{
						opacity: 1,
						y: 0,
						duration: 0.9,
						stagger: 0.15,
						ease: 'power3.out',
						scrollTrigger: { trigger: bodyEls[0], start: 'top 85%' }
					}
				);
			}

			if (statEls.length) {
				gsap.fromTo(
					statEls,
					{ opacity: 0, y: 20 },
					{
						opacity: 1,
						y: 0,
						duration: 0.7,
						stagger: 0.1,
						ease: 'power3.out',
						scrollTrigger: { trigger: statEls[0], start: 'top 90%' }
					}
				);
			}
		}, sectionEl);

		cleanup = () => ctx.revert();
	});

	onDestroy(() => {
		cleanup?.();
	});
</script>

<section id="about" class="about" bind:this={sectionEl} aria-labelledby="about-title">
	<div class="container about-inner">
		<aside class="meta">
			<div class="eyebrow mono" bind:this={eyebrowEl}>{d.about.eyebrow}</div>
			<div class="meta-line"></div>
		</aside>

		<div class="content">
			<h2 id="about-title" class="title" bind:this={titleEl}>{d.about.title}</h2>

			<div class="body">
				{#each d.about.body as paragraph, i (i)}
					<p bind:this={bodyEls[i]}>{paragraph}</p>
				{/each}
			</div>

			<div class="stats">
				{#each portfolio.about.highlights as stat, i (i)}
					<div class="stat" bind:this={statEls[i]}>
						<div class="stat-value">{stat.value}</div>
						<div class="stat-label mono">{$lang === 'es' ? stat.label_es : stat.label_en}</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	.about {
		padding-block: var(--space-3xl);
	}

	.about-inner {
		display: grid;
		grid-template-columns: 200px 1fr;
		gap: var(--space-xl);
		align-items: start;
	}

	.meta {
		position: sticky;
		top: var(--space-3xl);
	}

	.eyebrow {
		color: var(--color-muted);
	}

	.meta-line {
		width: 64px;
		height: 1px;
		background: var(--color-line-strong);
		margin-top: var(--space-md);
	}

	.title {
		font-family: var(--font-display);
		font-size: var(--fs-h1);
		line-height: 1;
		letter-spacing: -0.03em;
		color: var(--color-fg);
		margin-bottom: var(--space-xl);
		max-width: 16ch;
		clip-path: inset(var(--reveal, 0%) 0 0 0);
	}

	.body {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		max-width: 60ch;
	}

	.body p {
		font-size: var(--fs-h3);
		line-height: 1.4;
		color: var(--color-fg-soft);
		font-weight: 300;
	}

	.stats {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: var(--space-md);
		margin-top: var(--space-2xl);
		padding-top: var(--space-lg);
		border-top: 1px solid var(--color-line);
	}

	.stat {
		display: flex;
		flex-direction: column;
		gap: var(--space-2xs);
	}

	.stat-value {
		font-family: var(--font-display);
		font-size: clamp(2rem, 5vw, 4rem);
		line-height: 1;
		color: var(--color-accent);
		font-style: italic;
	}

	.stat-label {
		color: var(--color-muted);
	}

	@media (max-width: 900px) {
		.about-inner {
			grid-template-columns: 1fr;
			gap: var(--space-lg);
		}
		.meta {
			position: static;
		}
		.stats {
			grid-template-columns: 1fr;
			gap: var(--space-md);
		}
	}
</style>