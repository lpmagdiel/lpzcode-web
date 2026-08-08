<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { dict } from '$lib/i18n';
	import { loadGSAP, prefersReducedMotion } from '$lib/utils/motion';
	import { portfolio } from '$lib/data/portfolio';
	import Marquee from './Marquee.svelte';

	let sectionEl: HTMLElement | undefined = $state();
	let headerEl: HTMLElement | undefined = $state();

	let d = $derived($dict);

	let cleanup: (() => void) | undefined;

	onMount(async () => {
		if (!browser || !sectionEl || prefersReducedMotion()) return;

		const lib = await loadGSAP();
		if (!lib) return;
		const { gsap } = lib;

		const ctx = gsap.context(() => {
			if (headerEl) {
				gsap.fromTo(
					headerEl.children,
					{ opacity: 0, y: 24 },
					{
						opacity: 1,
						y: 0,
						duration: 0.8,
						stagger: 0.12,
						ease: 'power3.out',
						scrollTrigger: { trigger: headerEl, start: 'top 85%' }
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

<section id="skills" class="skills" bind:this={sectionEl} aria-labelledby="skills-title">
	<div class="container">
		<header class="header" bind:this={headerEl}>
			<div class="eyebrow mono">{d.skills.eyebrow}</div>
			<h2 id="skills-title" class="title">{d.skills.title}</h2>
		</header>
	</div>

	<div class="rows">
		<Marquee text={portfolio.skills.languages.join('  •  ')} speed={60} direction="left" />
		<Marquee text={portfolio.skills.frameworks.join('  ✦  ')} speed={50} direction="right" accent />
		<Marquee text={portfolio.skills.tools.join('  ◇  ')} speed={70} direction="left" />
	</div>

	<div class="container categories">
		<div class="cat">
			<div class="cat-label mono">{d.skills.languages}</div>
			<div class="cat-viewport" aria-label={d.skills.languages}>
				<Marquee border={false} padding={false} speed={50} direction="left">
					<div class="chip-group">
						{#each portfolio.skills.languages as item (item)}<span class="chip">{item}</span>{/each}
					</div>
				</Marquee>
			</div>
		</div>
		<div class="cat">
			<div class="cat-label mono">{d.skills.frameworks}</div>
			<div class="cat-viewport" aria-label={d.skills.frameworks}>
				<Marquee border={false} padding={false} speed={45} direction="right">
					<div class="chip-group">
						{#each portfolio.skills.frameworks as item (item)}<span class="chip">{item}</span>{/each}
					</div>
				</Marquee>
			</div>
		</div>
		<div class="cat">
			<div class="cat-label mono">{d.skills.tools}</div>
			<div class="cat-viewport" aria-label={d.skills.tools}>
				<Marquee border={false} padding={false} speed={55} direction="left">
					<div class="chip-group">
						{#each portfolio.skills.tools as item (item)}<span class="chip">{item}</span>{/each}
					</div>
				</Marquee>
			</div>
		</div>
	</div>
</section>

<style>
	.skills {
		padding-block: var(--space-3xl);
	}

	.header {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		margin-bottom: var(--space-xl);
	}

	.eyebrow {
		color: var(--color-muted);
	}

	.title {
		font-family: var(--font-display);
		font-size: var(--fs-h1);
		line-height: 1;
		letter-spacing: -0.03em;
		max-width: 14ch;
	}

	.rows {
		display: flex;
		flex-direction: column;
		margin-block: var(--space-xl);
	}

	.categories {
		display: flex;
		flex-direction: column;
		gap: var(--space-lg);
		margin-top: var(--space-2xl);
	}

	.cat {
		display: grid;
		grid-template-columns: 220px 1fr;
		gap: var(--space-lg);
		padding-block: var(--space-md);
		border-top: 1px solid var(--color-line);
		align-items: center;
	}

	.cat-label {
		color: var(--color-muted);
		align-self: start;
		padding-top: var(--space-2xs);
	}

	.cat-viewport {
		overflow: hidden;
		width: 100%;
		mask-image: linear-gradient(
			to right,
			transparent 0,
			#000 var(--space-md),
			#000 calc(100% - var(--space-md)),
			transparent 100%
		);
		-webkit-mask-image: linear-gradient(
			to right,
			transparent 0,
			#000 var(--space-md),
			#000 calc(100% - var(--space-md)),
			transparent 100%
		);
	}

	.chip-group {
		display: flex;
		gap: var(--space-xs);
		padding-right: var(--space-xs);
		flex: none;
	}

	.chip {
		display: inline-flex;
		align-items: center;
		padding: var(--space-2xs) var(--space-sm);
		font-size: var(--fs-small);
		color: var(--color-fg-soft);
		background: transparent;
		border: 1px solid var(--color-line-strong);
		border-radius: var(--radius);
		white-space: nowrap;
		transition:
			color var(--dur-fast) var(--ease-soft),
			border-color var(--dur-fast) var(--ease-soft),
			background var(--dur-fast) var(--ease-soft);
	}

	.chip:hover {
		color: var(--color-bg);
		background: var(--color-accent);
		border-color: var(--color-accent);
	}

	@media (max-width: 768px) {
		.cat {
			grid-template-columns: 1fr;
			gap: var(--space-sm);
		}
	}
</style>
