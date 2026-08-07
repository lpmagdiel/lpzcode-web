import { writable, derived, get } from 'svelte/store';
import { browser } from '$app/environment';
import { es, type EsDict } from './es';
import { en, type EnDict } from './en';

export type Lang = 'es' | 'en';

type Dict = EsDict | EnDict;

const dictionaries: Record<Lang, Dict> = { es, en };

function detectInitialLang(): Lang {
	if (!browser) return 'es';
	try {
		const saved = localStorage.getItem('lang') as Lang | null;
		if (saved === 'es' || saved === 'en') return saved;
	} catch {}
	const nav = (navigator.language || 'es').toLowerCase();
	return nav.startsWith('es') ? 'es' : 'en';
}

export const lang = writable<Lang>(detectInitialLang());

if (browser) {
	lang.subscribe((value) => {
		try {
			localStorage.setItem('lang', value);
			document.documentElement.setAttribute('lang', value);
		} catch {}
	});
}

export const dict = derived(lang, ($lang) => dictionaries[$lang]);

export function t<K extends keyof Dict>(key: K): Dict[K] {
	return get(dict)[key];
}

export function toggleLang() {
	lang.update((current) => (current === 'es' ? 'en' : 'es'));
}