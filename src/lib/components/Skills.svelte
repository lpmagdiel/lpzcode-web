<script lang="ts">
	import { dict, lang } from '$lib/i18n';
	import { portfolio } from '$lib/data/portfolio';
	import Marquee from './Marquee.svelte';

	let d = $derived($dict);
	let groups = $derived([
		{ label: d.skills.languages, items: portfolio.skills.languages },
		{ label: d.skills.frameworks, items: portfolio.skills.frameworks },
		{ label: d.skills.tools, items: portfolio.skills.tools[$lang] }
	]);
</script>

<section id="skills" class="skills" aria-labelledby="skills-title">
	<Marquee text={[...portfolio.skills.frameworks, ...portfolio.skills.languages].join('  ✦  ') + '  ✦  '} />

	<div class="container inner">
		<header class="header">
			<div class="eyebrow mono">{d.skills.eyebrow}</div>
			<h2 id="skills-title" class="title">{d.skills.title}</h2>
		</header>

		<dl class="groups">
			{#each groups as group (group.label)}
				<div class="group">
					<dt class="mono">{group.label}</dt>
					<dd>{group.items.join(', ')}</dd>
				</div>
			{/each}
		</dl>
	</div>
</section>

<style>
	.inner {
		padding-top: var(--space-2xl);
	}

	.header {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		margin-bottom: var(--space-xl);
	}

	.eyebrow,
	dt {
		color: var(--color-muted);
	}

	.title {
		font-size: var(--fs-h1);
		line-height: 1;
		letter-spacing: -0.03em;
	}

	.groups {
		margin: 0;
	}

	.group {
		display: grid;
		grid-template-columns: 260px minmax(0, 1fr);
		gap: var(--space-xs) var(--space-lg);
		align-items: baseline;
		padding-block: var(--space-md);
		border-top: 1px solid var(--color-line);
	}

	dd {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--fs-h3);
		line-height: 1.4;
	}

	@media (max-width: 768px) {
		.group {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
