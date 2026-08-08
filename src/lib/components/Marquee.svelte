<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { loadGSAP, prefersReducedMotion } from '$lib/utils/motion';
	import type { Snippet } from 'svelte';

	type Props = {
		text?: string;
		speed?: number;
		direction?: 'left' | 'right';
		mono?: boolean;
		accent?: boolean;
		border?: boolean;
		padding?: boolean;
		children?: Snippet;
	};

	let {
		text = '',
		speed = 40,
		direction = 'left',
		mono = true,
		accent = false,
		border = true,
		padding = true,
		children
	}: Props = $props();

	let trackEl: HTMLElement | undefined = $state();

	let cleanup: (() => void) | undefined;

	onMount(async () => {
		if (!browser || !trackEl || prefersReducedMotion()) return;

		const lib = await loadGSAP();
		if (!lib || !trackEl) return;
		const { gsap } = lib;

		const initAnimation = () => {
			const total = trackEl.scrollWidth / 2;
			if (total === 0) {
				// fallback: try again after a short delay
				setTimeout(initAnimation, 100);
				return;
			}

			const tween = gsap.to(trackEl, {
				x: direction === 'left' ? -total : total,
				duration: total / speed,
				ease: 'none',
				repeat: -1,
				modifiers: {
					x: gsap.utils.unitize((x: string) => {
						const n = parseFloat(x);
						if (direction === 'left') {
							return `${(((n % total) + total) % total) - total / 2}px`;
						}
						return `${(((n % total) - total) % total) + total / 2}px`;
					})
				}
			});

			cleanup = () => tween.kill();
		};

		if (trackEl.scrollWidth === 0) {
			requestAnimationFrame(() => {
				requestAnimationFrame(initAnimation);
			});
		} else {
			initAnimation();
		}
	});

	onDestroy(() => {
		cleanup?.();
	});
</script>

<div class="marquee" class:accent class:no-border={!border} class:no-padding={!padding} aria-hidden="true">
	<div class="track" bind:this={trackEl}>
		{#if children}
			{@render children()}
			{@render children()}
		{:else}
			<span class="item" class:mono class:display={!mono}>{text}</span>
			<span class="item" class:mono class:display={!mono}>{text}</span>
		{/if}
	</div>
</div>

<style>
	.marquee {
		overflow: hidden;
		width: 100%;
		padding-block: var(--space-md);
		border-block: 1px solid var(--color-line);
	}

	.marquee.no-border {
		border-block: none;
	}

	.marquee.no-padding {
		padding-block: 0;
	}

	.marquee.accent {
		border-color: var(--color-accent);
	}

	.track {
		display: flex;
		gap: var(--space-2xl);
		width: max-content;
		will-change: transform;
	}

	.item {
		display: inline-block;
		font-family: var(--font-mono);
		font-size: clamp(2rem, 5vw, 4rem);
		letter-spacing: var(--tracking-tight);
		text-transform: uppercase;
		white-space: nowrap;
		color: var(--color-fg-soft);
	}

	.marquee.accent .item {
		color: var(--color-accent);
		font-style: italic;
		font-family: var(--font-display);
		text-transform: none;
	}
</style>