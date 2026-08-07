<script lang="ts">
	import { lang, toggleLang } from '$lib/i18n';
	import { dict } from '$lib/i18n';

	let current = $derived($lang);
	let other = $derived(current === 'es' ? 'EN' : 'ES');
	let d = $derived($dict);
</script>

<button
	type="button"
	class="lang-toggle"
	onclick={toggleLang}
	aria-label={d.a11y.langToggle}
	title={d.a11y.langToggle}
>
	<span class="mono current">{current.toUpperCase()}</span>
	<span class="mono sep">/</span>
	<span class="mono other">{other}</span>
</button>

<style>
	.lang-toggle {
		display: inline-flex;
		align-items: baseline;
		gap: var(--space-2xs);
		padding: var(--space-2xs) 0;
		color: var(--color-fg-soft);
		transition: color var(--dur-fast) var(--ease-soft);
	}

	.lang-toggle:hover {
		color: var(--color-fg);
	}

	.current {
		color: var(--color-fg);
	}

	.sep {
		color: var(--color-muted);
	}

	.other {
		color: var(--color-muted);
		transition: color var(--dur-fast) var(--ease-soft);
	}

	.lang-toggle:hover .other {
		color: var(--color-accent);
	}
</style>