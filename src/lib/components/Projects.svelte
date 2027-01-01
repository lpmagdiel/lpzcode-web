<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { dict, lang } from '$lib/i18n';
	import { loadGSAP, prefersReducedMotion } from '$lib/utils/motion';
	import { portfolio } from '$lib/data/portfolio';
	import consoleImg from '$lib/assets/quesillo/consola.webp';
	import tuani from '$lib/assets/quesillo/copa-tuani.webp';
	import canon from '$lib/assets/quesillo/canon-dormido.webp';
	import espantos from '$lib/assets/quesillo/torneo-espantos.webp';

	const shots = [
		{ src: tuani, name: 'Copa Tuani' },
		{ src: canon, name: 'El Cañón Dormido' },
		{ src: espantos, name: 'Torneo de Espantos' }
	];

	const { featured, projects, archive, github } = portfolio;

	let sectionEl: HTMLElement | undefined = $state();
	let d = $derived($dict);

	let cleanup: (() => void) | undefined;

	onMount(async () => {
		if (!sectionEl || prefersReducedMotion()) return;

		const lib = await loadGSAP();
		if (!lib || !sectionEl) return;
		const { gsap } = lib;

		const ctx = gsap.context(() => {
			for (const el of gsap.utils.toArray<HTMLElement>('.reveal')) {
				gsap.from(el, {
					opacity: 0,
					y: 32,
					duration: 0.8,
					ease: 'power3.out',
					scrollTrigger: { trigger: el, start: 'top 90%' }
				});
			}
		}, sectionEl);

		cleanup = () => ctx.revert();
	});

	onDestroy(() => cleanup?.());
</script>

{#snippet tags(items: string[])}
	<ul class="tags">
		{#each items as tag (tag)}
			<li class="tag mono">{tag}</li>
		{/each}
	</ul>
{/snippet}

<section id="work" class="projects" bind:this={sectionEl} aria-labelledby="work-title">
	<div class="container">
		<header class="header reveal">
			<div class="eyebrow mono">{d.projects.eyebrow}</div>
			<h2 id="work-title" class="title">{d.projects.title}</h2>
		</header>

		<article class="featured reveal">
			<div class="featured-text">
				<div class="featured-label mono">{d.projects.featured} · {featured.year}</div>
				<h3 class="featured-title">{featured.title}</h3>
				<p class="featured-desc">{featured.description[$lang]}</p>
				{@render tags(featured.technologies)}
				<a class="play mono" href={featured.link} target="_blank" rel="noopener noreferrer">
					{d.projects.play} ↗
				</a>
			</div>
			<div class="featured-media">
				<img class="console" src={consoleImg} alt={d.projects.consoleAlt} width="640" height="1219" loading="lazy" />
				<div class="shots">
					{#each shots as shot (shot.name)}
						<figure>
							<img src={shot.src} alt={shot.name} width="768" height="432" loading="lazy" />
						</figure>
					{/each}
				</div>
			</div>
		</article>

		<div class="grid">
			{#each projects as project (project.slug)}
				<article class="card reveal">
					<div class="year mono">{project.year}</div>
					<h3 class="card-title">{project.title}</h3>
					<p class="card-desc">{project.description[$lang]}</p>
					{@render tags(project.technologies)}
					<div class="card-links mono">
						{#if project.link}
							<a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`${d.projects.demo} ${project.title}`}>
								{d.projects.demo} ↗
							</a>
						{/if}
						{#if project.repo}
							<a href={project.repo} target="_blank" rel="noopener noreferrer" aria-label={`${d.projects.code}: ${project.title}`}>
								{d.projects.code} ↗
							</a>
						{/if}
					</div>
				</article>
			{/each}
		</div>

		<h3 class="archive-title mono reveal">{d.projects.archive}</h3>
		<ul class="archive reveal">
			{#each archive as project (project.slug)}
				<li>
					<a href={project.link ?? project.repo} target="_blank" rel="noopener noreferrer">
						<span class="year mono">{project.year}</span>
						<span class="archive-name">{project.title}</span>
						<span class="archive-desc">{project.description[$lang]}</span>
						<span class="arrow" aria-hidden="true">↗</span>
					</a>
				</li>
			{/each}
		</ul>

		<div class="more">
			<a class="more-link mono" href={github} target="_blank" rel="noopener noreferrer">{d.projects.more} ↗</a>
		</div>
	</div>
</section>

<style>
	.projects {
		padding-block: var(--space-2xl) var(--space-3xl);
	}

	.header {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		margin-bottom: var(--space-xl);
	}

	.eyebrow,
	.year {
		color: var(--color-muted);
	}

	.title {
		font-size: var(--fs-h1);
		line-height: 1;
		letter-spacing: -0.03em;
	}

	/* ---- Featured ---- */
	.featured {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		gap: var(--space-xl);
		align-items: center;
		padding: clamp(1.25rem, 4vw, 3.5rem);
		background: var(--color-bg-elev);
		border: 1px solid var(--color-line);
		border-radius: var(--radius-lg);
	}

	.featured-text {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--space-md);
	}

	.featured-label {
		color: var(--color-accent-text);
	}

	.featured-title {
		font-size: clamp(2.5rem, 5vw, 4.5rem);
		letter-spacing: -0.03em;
	}

	.featured-desc {
		color: var(--color-fg-soft);
		max-width: 46ch;
	}

	.play {
		margin-top: var(--space-xs);
		padding: var(--space-sm) var(--space-md);
		background: var(--color-accent);
		color: var(--color-on-accent);
		border-radius: var(--radius);
		transition: background var(--dur-fast) var(--ease-soft);
	}

	.play:hover {
		background: var(--color-accent-soft);
	}

	.featured-media {
		display: grid;
		grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
		gap: var(--space-md);
		align-items: center;
	}

	.featured-media img {
		width: 100%;
		height: auto;
	}

	.console {
		border-radius: clamp(14px, 2vw, 24px);
	}

	.shots {
		display: grid;
		gap: var(--space-sm);
	}

	.shots figure {
		margin: 0;
	}

	.shots img {
		border-radius: 6px;
	}

	/* ---- Cards ---- */
	.grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-md);
		margin-top: var(--space-md);
	}

	.card {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		padding: clamp(1.25rem, 2.5vw, 2rem);
		border: 1px solid var(--color-line);
		border-radius: var(--radius-lg);
		transition: border-color var(--dur-fast) var(--ease-soft);
	}

	.card:hover {
		border-color: var(--color-line-strong);
	}

	.card-title {
		font-size: var(--fs-h2);
		line-height: 1.1;
	}

	.card-desc {
		color: var(--color-fg-soft);
		max-width: 48ch;
	}

	.card-links {
		display: flex;
		gap: var(--space-md);
		margin-top: auto;
		padding-top: var(--space-md);
	}

	.card-links a {
		padding-block: var(--space-2xs);
		border-bottom: 1px solid var(--color-line-strong);
		transition:
			color var(--dur-fast) var(--ease-soft),
			border-color var(--dur-fast) var(--ease-soft);
	}

	.card-links a:hover,
	.more-link:hover {
		color: var(--color-accent-text);
		border-color: var(--color-accent);
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-xs);
	}

	.tag {
		padding: 2px var(--space-xs);
		font-size: 0.75rem;
		color: var(--color-muted);
		border: 1px solid var(--color-line-strong);
		border-radius: var(--radius);
	}

	/* ---- Archive ---- */
	.archive-title {
		margin: var(--space-2xl) 0 var(--space-md);
		color: var(--color-muted);
	}

	.archive {
		border-top: 1px solid var(--color-line);
	}

	.archive a {
		display: grid;
		grid-template-columns: 64px minmax(0, 2fr) minmax(0, 5fr) auto;
		gap: var(--space-md);
		align-items: baseline;
		padding-block: var(--space-sm);
		border-bottom: 1px solid var(--color-line);
	}

	.archive-name {
		font-family: var(--font-display);
		font-size: var(--fs-h3);
		transition: color var(--dur-fast) var(--ease-soft);
	}

	.archive a:hover .archive-name {
		color: var(--color-accent-text);
	}

	.archive-desc {
		color: var(--color-fg-soft);
	}

	.arrow {
		font-family: var(--font-mono);
		color: var(--color-muted);
	}

	.more {
		margin-top: var(--space-lg);
		text-align: right;
	}

	.more-link {
		display: inline-block;
		padding-block: var(--space-2xs);
		border-bottom: 1px solid var(--color-line-strong);
		color: var(--color-fg-soft);
	}

	@media (max-width: 900px) {
		.featured {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-lg);
		}
	}

	@media (max-width: 640px) {
		.grid {
			grid-template-columns: minmax(0, 1fr);
		}
		.archive a {
			grid-template-columns: 48px minmax(0, 1fr) auto;
			gap: var(--space-2xs) var(--space-sm);
		}
		.archive-desc {
			grid-column: 2;
			grid-row: 2;
		}
	}
</style>
