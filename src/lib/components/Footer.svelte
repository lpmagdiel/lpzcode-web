<script lang="ts">
	import { dict } from '$lib/i18n';
	import { portfolio } from '$lib/data/portfolio';

	let d = $derived($dict);
	const year = new Date().getFullYear();
</script>

<footer class="footer">
	<div class="container footer-inner">
		<div class="left">
			<div class="brand mono">{portfolio.person.handle}</div>
			<div class="meta mono">© {year} — {portfolio.person.name}</div>
		</div>
		<div class="right">
			<div class="meta mono">{d.footer.builtWith}</div>
			<div class="meta mono">{d.footer.hosted}</div>
		</div>
	</div>
	<div class="big-mark" aria-hidden="true">{portfolio.person.handle}</div>
</footer>

<style>
	.footer {
		position: relative;
		padding-block: var(--space-2xl) 0;
		border-top: 1px solid var(--color-line);
		overflow: hidden;
	}

	.footer-inner {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		gap: var(--space-lg);
		padding-bottom: var(--space-lg);
		flex-wrap: wrap;
	}

	.left,
	.right {
		display: flex;
		flex-direction: column;
		gap: var(--space-2xs);
	}

	.brand {
		color: var(--color-fg);
	}

	.meta {
		color: var(--color-muted);
	}

	.big-mark {
		font-family: var(--font-display);
		font-size: clamp(6rem, 28vw, 24rem);
		line-height: 0.8;
		letter-spacing: -0.05em;
		color: var(--color-fg);
		text-align: center;
		margin-top: var(--space-md);
		font-style: italic;
		opacity: 0.06;
		user-select: none;
	}

	:root[data-theme='light'] .big-mark {
		opacity: 0.08;
	}
</style>