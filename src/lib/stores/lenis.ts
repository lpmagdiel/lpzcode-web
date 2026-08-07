import Lenis from 'lenis';
import { browser } from '$app/environment';

let lenis: Lenis | null = null;

export function initLenis() {
	if (!browser || lenis) return lenis;

	const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	lenis = new Lenis({
		duration: reduced ? 0 : 1.2,
		easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
		smoothWheel: true,
		wheelMultiplier: 1,
		touchMultiplier: 1.4
	});

	function raf(time: number) {
		lenis?.raf(time);
		requestAnimationFrame(raf);
	}
	requestAnimationFrame(raf);

	document.documentElement.classList.add('lenis');

	return lenis;
}

export function getLenis() {
	return lenis;
}

export function destroyLenis() {
	lenis?.destroy();
	lenis = null;
	if (browser) document.documentElement.classList.remove('lenis');
}