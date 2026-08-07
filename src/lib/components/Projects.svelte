<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { dict } from '$lib/i18n';
	import { loadGSAP, prefersReducedMotion } from '$lib/utils/motion';
	import { portfolio } from '$lib/data/portfolio';

	let sectionEl: HTMLElement | undefined = $state();
	let headerEl: HTMLElement | undefined = $state();
	let listEl: HTMLElement | undefined = $state();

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
					{ opacity: 0, y: 30 },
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

			if (listEl) {
				const items = listEl.querySelectorAll('.project-row');
				gsap.fromTo(
					items,
					{ opacity: 0, y: 40 },
					{
						opacity: 1,
						y: 0,
						duration: 0.9,
						stagger: 0.12,
						ease: 'power3.out',
						scrollTrigger: { trigger: listEl, start: 'top 80%' }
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

<section id="work" class="projects" bind:this={sectionEl} aria-labelledby="work-title">
	<div class="container">
		<header class="header" bind:this={headerEl}>
			<div class="eyebrow mono">{d.projects.eyebrow}</div>
			<h2 id="work-title" class="title">{d.projects.title}</h2>
		</header>

		<div class="list" bind:this={listEl}>
			{#each portfolio.projects as project, i (project.slug)}
				<article class="project-row">
					<a class="project-link" href={project.url ?? project.repo ?? '#'} target="_blank" rel="noopener noreferrer">
						<div class="num mono">{String(i + 1).padStart(2, '0')}</div>
						<div class="content">
							<h3 class="project-title">
								{project.title}
								<span class="arrow">↗</span>
							</h3>
							<p class="project-desc">{project.description}</p>
							<div class="tags">
								{#each project.tags as tag (tag)}
									<span class="tag mono">{tag}</span>
								{/each}
							</div>
						</div>
						<div class="year mono">{project.year}</div>
					</a>
				</article>
			{/each}
		</div>

		{#if portfolio.socials.find((s) => s.icon === 'github')}
			<div class="more">
				<a
					class="more-link"
					href={portfolio.socials.find((s) => s.icon === 'github')?.url ?? '#'}
					target="_blank"
					rel="noopener noreferrer"
				>
					{d.projects.more} ↗
				</a>
			</div>
		{/if}
	</div>
</section>

<style>
	.projects {
		padding-block: var(--space-3xl);
	}

	.header {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		margin-bottom: var(--space-2xl);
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

	.list {
		border-top: 1px solid var(--color-line);
	}

	.project-row {
		border-bottom: 1px solid var(--color-line);
	}

	.project-link {
		display: grid;
		grid-template-columns: 80px 1fr auto;
		gap: var(--space-lg);
		align-items: start;
		padding-block: var(--space-lg);
		transition: padding var(--dur-fast) var(--ease-soft);
	}

	.project-link:hover {
		padding-inline-start: var(--space-md);
	}

	.num {
		color: var(--color-muted);
		padding-top: var(--space-2xs);
	}

	.content {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.project-title {
		font-family: var(--font-display);
		font-size: var(--fs-h2);
		line-height: 1.1;
		letter-spacing: -0.02em;
		color: var(--color-fg);
		display: inline-flex;
		align-items: baseline;
		gap: var(--space-sm);
		transition: color var(--dur-fast) var(--ease-soft);
	}

	.project-link:hover .project-title {
		color: var(--color-accent);
	}

	.arrow {
		font-family: var(--font-mono);
		font-size: 1.25rem;
		color: var(--color-accent);
		transition: transform var(--dur-fast) var(--ease-soft);
	}

	.project-link:hover .arrow {
		transform: translate(4px, -4px);
	}

	.project-desc {
		max-width: 60ch;
		color: var(--color-fg-soft);
		font-weight: 300;
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-xs);
		margin-top: var(--space-xs);
	}

	.tag {
		padding: 2px var(--space-xs);
		font-size: 0.75rem;
		color: var(--color-muted);
		border: 1px solid var(--color-line);
		border-radius: var(--radius);
	}

	.year {
		color: var(--color-muted);
		padding-top: var(--space-2xs);
	}

	.more {
		margin-top: var(--space-xl);
		text-align: right;
	}

	.more-link {
		display: inline-flex;
		gap: var(--space-xs);
		padding-bottom: var(--space-2xs);
		border-bottom: 1px solid var(--color-line-strong);
		color: var(--color-fg-soft);
		font-family: var(--font-mono);
		font-size: var(--fs-mono);
		text-transform: uppercase;
		letter-spacing: var(--tracking-wide);
		transition:
			color var(--dur-fast) var(--ease-soft),
			border-color var(--dur-fast) var(--ease-soft);
	}

	.more-link:hover {
		color: var(--color-accent);
		border-color: var(--color-accent);
	}

	@media (max-width: 768px) {
		.project-link {
			grid-template-columns: 40px 1fr;
			gap: var(--space-md);
		}
		.year {
			grid-column: 2;
			padding-top: 0;
		}
		.title {
			max-width: 100%;
		}
	}
</style>