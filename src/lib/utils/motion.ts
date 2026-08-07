import { browser } from '$app/environment';
import { getLenis } from '$lib/stores/lenis';

type SplitTextConfig = {
	type?: 'chars' | 'words' | 'lines' | 'chars,words,lines';
	tagName?: string;
};

/**
 * SplitText lightweight reimpl — wraps each char/word in a span with display:inline-block
 * preserving whitespace via non-breaking spaces for chars mode.
 * Avoids pulling the GSAP SplitText plugin (which requires Club GSAP).
 */
export function splitText(
	node: HTMLElement,
	config: SplitTextConfig = {}
): { destroy(): void } {
	const { type = 'chars' } = config;
	const original = node.innerHTML;
	const text = node.textContent ?? '';

	if (type === 'chars') {
		const chars = [...text].map((c) => {
			if (c === ' ') return '<span class="char" style="display:inline-block">&nbsp;</span>';
			return `<span class="char" style="display:inline-block">${c}</span>`;
		});
		node.innerHTML = chars.join('');
	} else if (type === 'words') {
		const words = text.split(/(\s+)/).map((w) => {
			if (/^\s+$/.test(w)) return w;
			return `<span class="word" style="display:inline-block">${w}</span>`;
		});
		node.innerHTML = words.join('');
	}

	return {
		destroy() {
			node.innerHTML = original;
		}
	};
}

export type MotionLib = {
	gsap: typeof import('gsap').gsap;
	ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
};

export async function loadGSAP(): Promise<MotionLib | null> {
	if (!browser) return null;
	const { gsap } = await import('gsap');
	const { ScrollTrigger } = await import('gsap/ScrollTrigger');
	gsap.registerPlugin(ScrollTrigger);

	const lenis = getLenis();
	if (lenis) {
		lenis.on('scroll', ScrollTrigger.update);
		gsap.ticker.lagSmoothing(0);
	}

	return { gsap, ScrollTrigger };
}

export function prefersReducedMotion(): boolean {
	if (!browser) return false;
	return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}