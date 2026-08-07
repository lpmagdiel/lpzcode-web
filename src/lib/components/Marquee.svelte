<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { loadGSAP, prefersReducedMotion } from '$lib/utils/motion';

	type Props = {
		text: string;
		speed?: number;
		direction?: 'left' | 'right';
		mono?: boolean;
		accent?: boolean;
	};

	let { text, speed = 40, direction = 'left', mono = true, accent = false }: Props = $props();

	let trackEl: HTMLElement | undefined = $state();

	let cleanup: (() => void) | undefined;

	onMount(async () => {
		if (!browser || !trackEl || prefersReducedMotion()) return;

		const lib = await loadGSAP();
		if (!lib || !trackEl) return;
		const { gsap } = lib;

		const total = trackEl.scrollWidth / 2;
		if (total === 0) return;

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
	});

	onDestroy(() => {
		cleanup?.();
	});
</script>

<div class="marquee" class:accent aria-hidden="true">
	<div class="track" bind:this={trackEl}>
		<span class="item" class:mono class:display={!mono}>{text}</span>
		<span class="item" class:mono class:display={!mono}>{text}</span>
	</div>
</div>

<style>
	.marquee {
		overflow: hidden;
		width: 100%;
		padding-block: var(--space-md);
		border-block: 1px solid var(--color-line);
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