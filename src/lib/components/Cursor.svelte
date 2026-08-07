<script lang="ts">
	import { onMount } from 'svelte';
	import { browser } from '$app/environment';

	let dotEl: HTMLDivElement | undefined = $state();
	let ringEl: HTMLDivElement | undefined = $state();
	let enabled = $state(false);

	let mouseX = $state(0);
	let mouseY = $state(0);
	let ringX = $state(0);
	let ringY = $state(0);
	let hovering = $state(false);

	onMount(() => {
		if (!browser) return;
		if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		enabled = true;
		document.documentElement.classList.add('has-cursor');

		const onMove = (e: MouseEvent) => {
			mouseX = e.clientX;
			mouseY = e.clientY;
		};

		const checkHover = (e: MouseEvent) => {
			const target = e.target as HTMLElement;
			const interactive = target.closest('a, button, [data-magnetic], [data-cursor="hover"]');
			hovering = !!interactive;
		};

		window.addEventListener('mousemove', onMove);
		window.addEventListener('mouseover', checkHover);

		let raf = 0;
		const tick = () => {
			ringX += (mouseX - ringX) * 0.18;
			ringY += (mouseY - ringY) * 0.18;
			if (ringEl) {
				ringEl.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%) scale(${hovering ? 0.4 : 1})`;
			}
			if (dotEl) {
				dotEl.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
			}
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);

		return () => {
			window.removeEventListener('mousemove', onMove);
			window.removeEventListener('mouseover', checkHover);
			cancelAnimationFrame(raf);
			document.documentElement.classList.remove('has-cursor');
		};
	});
</script>

{#if enabled}
	<div bind:this={dotEl} class="cursor-dot" aria-hidden="true"></div>
	<div bind:this={ringEl} class="cursor-ring" aria-hidden="true"></div>
{/if}

<style>
	.cursor-dot {
		position: fixed;
		top: 0;
		left: 0;
		width: 6px;
		height: 6px;
		background: var(--color-accent);
		border-radius: 50%;
		pointer-events: none;
		z-index: var(--z-cursor);
		mix-blend-mode: difference;
		will-change: transform;
	}

	.cursor-ring {
		position: fixed;
		top: 0;
		left: 0;
		width: 36px;
		height: 36px;
		border: 1px solid var(--color-fg);
		border-radius: 50%;
		pointer-events: none;
		z-index: calc(var(--z-cursor) - 1);
		mix-blend-mode: difference;
		will-change: transform;
		transition:
			width var(--dur-fast) var(--ease-soft),
			height var(--dur-fast) var(--ease-soft),
			border-color var(--dur-fast) var(--ease-soft);
	}

	/* Cursor overrides moved to src/app.css */
</style>