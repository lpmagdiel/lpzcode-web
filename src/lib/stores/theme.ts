import { writable } from 'svelte/store';
import { browser } from '$app/environment';

export type Theme = 'dark' | 'light';

function createTheme() {
	const initial: Theme = browser
		? ((localStorage.getItem('theme') as Theme) ??
				(window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'))
		: 'dark';

	const { subscribe, set, update } = writable<Theme>(initial);

	function apply(theme: Theme) {
		if (!browser) return;
		const root = document.documentElement;
		const change = () => {
			root.setAttribute('data-theme', theme);
			try {
				localStorage.setItem('theme', theme);
			} catch {}
		};

		// Animate transition if supported
		if ('startViewTransition' in document && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			(document as any).startViewTransition(change);
		} else {
			change();
		}
	}

	return {
		subscribe,
		set(theme: Theme) {
			apply(theme);
			set(theme);
		},
		update(updater: (t: Theme) => Theme) {
			update((current) => {
				const next = updater(current);
				apply(next);
				return next;
			});
		},
		toggle() {
			update((current) => {
				const next: Theme = current === 'dark' ? 'light' : 'dark';
				apply(next);
				return next;
			});
		}
	};
}

export const theme = createTheme();