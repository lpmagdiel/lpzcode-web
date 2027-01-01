<script lang="ts">
	import { theme } from '$lib/stores/theme';
	import { dict } from '$lib/i18n';

	let current = $derived($theme);
	let d = $derived($dict);
</script>

<button
	type="button"
	class="theme-toggle"
	onclick={() => theme.toggle()}
	aria-label={d.a11y.themeToggle}
	title={d.a11y.themeToggle}
>
	<span class="track" data-theme={current} aria-hidden="true">
		<span class="dot"></span>
	</span>
	<span class="label mono">{current === 'dark' ? d.a11y.dark : d.a11y.light}</span>
</button>

<style>
	.theme-toggle {
		display: inline-flex;
		align-items: center;
		gap: var(--space-xs);
		padding: var(--space-2xs) 0;
		color: var(--color-fg-soft);
		transition: color var(--dur-fast) var(--ease-soft);
	}

	.theme-toggle:hover {
		color: var(--color-fg);
	}

	.track {
		position: relative;
		display: inline-block;
		width: 32px;
		height: 16px;
		border: 1px solid var(--color-line-strong);
		border-radius: 999px;
		transition: border-color var(--dur-fast) var(--ease-soft);
	}

	.track[data-theme='light'] {
		border-color: var(--color-accent);
	}

	.dot {
		position: absolute;
		top: 1px;
		left: 1px;
		width: 12px;
		height: 12px;
		background: var(--color-fg);
		border-radius: 50%;
		transform: translateX(0);
		transition:
			transform var(--dur-fast) var(--ease-soft),
			background var(--dur-fast) var(--ease-soft);
	}

	.track[data-theme='light'] .dot {
		transform: translateX(16px);
		background: var(--color-accent);
	}

	.label {
		min-width: 36px;
		text-align: left;
	}
</style>