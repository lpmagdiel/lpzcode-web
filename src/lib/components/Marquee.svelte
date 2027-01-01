<script lang="ts">
	type Props = {
		text: string;
		/** Pixels per second */
		speed?: number;
	};

	let { text, speed = 50 }: Props = $props();

	let viewWidth = $state(0);
	let itemWidth = $state(0);

	// Enough copies to cover the viewport while one of them scrolls out
	let copies = $derived(itemWidth ? Math.ceil(viewWidth / itemWidth) + 1 : 2);
</script>

<div class="marquee" aria-hidden="true" bind:clientWidth={viewWidth}>
	<div class="track" style:--shift={`-${itemWidth}px`} style:--duration={`${itemWidth / speed}s`}>
		<span class="item" bind:offsetWidth={itemWidth}>{text}</span>
		{#each { length: copies - 1 }, i (i)}
			<span class="item">{text}</span>
		{/each}
	</div>
</div>

<style>
	.marquee {
		overflow: hidden;
		padding-block: var(--space-md);
		border-block: 1px solid var(--color-line);
	}

	.track {
		display: flex;
		width: max-content;
		animation: marquee var(--duration) linear infinite;
	}

	.item {
		flex: none;
		font-family: var(--font-display);
		font-style: italic;
		font-size: clamp(1.75rem, 4vw, 3.25rem);
		letter-spacing: var(--tracking-tight);
		white-space: pre;
		color: var(--color-accent);
	}

	@keyframes marquee {
		to {
			transform: translateX(var(--shift));
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.track {
			animation: none;
		}
	}
</style>
