/**
 * EDITABLE CONTENT
 * Reemplazá los placeholders con tu información real.
 * Las traducciones de strings largos viven en src/lib/i18n/{es,en}.ts.
 */

export type Project = {
	title: string;
	slug: string;
	description: string;
	tags: string[];
	url?: string;
	repo?: string;
	image?: string;
	year: string;
};

export type Social = {
	label: string;
	url: string;
	icon: 'github' | 'linkedin' | 'twitter' | 'instagram' | 'mail' | 'globe';
};

export const portfolio = {
	person: {
		name: 'Magdiel',
		handle: 'lpzcode',
		role: 'Front-end Developer',
		location: 'La Plata, Argentina',
		email: 'hello@example.com'
	},

	about: {
		highlights: [
			{ label_es: 'Años construyendo web', label_en: 'Years building web', value: '5+' },
			{ label_es: 'Proyectos shipped', label_en: 'Projects shipped', value: '30+' },
			{ label_es: 'Basado en', label_en: 'Based in', value: 'La Plata, AR' }
		]
	},

	skills: {
		languages: ['TypeScript', 'JavaScript', 'Python', 'Go', 'HTML', 'CSS', 'SQL'],
		frameworks: ['Svelte', 'SvelteKit', 'React', 'Astro', 'Node', 'Express', 'Hono'],
		tools: ['Vite', 'PostgreSQL', 'Docker', 'Git', 'Figma', 'Tailwind', 'GSAP', 'Vercel', 'Dokploy']
	},

	projects: [
		{
			title: 'Atelier — Editorial platform',
			slug: 'atelier',
			description: 'CMS editorial con tipografía variable y navegación animada.',
			tags: ['SvelteKit', 'Postgres', 'GSAP'],
			url: 'https://example.com',
			repo: 'https://github.com/example/atelier',
			year: '2025'
		},
		{
			title: 'Folio — Photography portfolio',
			slug: 'folio',
			description: 'Portfolio minimal para fotógrafo con scroll cinemático.',
			tags: ['Astro', 'Lenis', 'WebGL'],
			url: 'https://example.com',
			year: '2024'
		},
		{
			title: 'Orbit — Real-time dashboard',
			slug: 'orbit',
			description: 'Dashboard en tiempo real con WebSockets y gráficos animados.',
			tags: ['Svelte', 'Hono', 'D3'],
			repo: 'https://github.com/example/orbit',
			year: '2024'
		},
		{
			title: 'Margen — Type foundry',
			slug: 'margen',
			description: 'Sitio para una type foundry independiente.',
			tags: ['SvelteKit', 'Variable fonts'],
			url: 'https://example.com',
			year: '2023'
		}
	] satisfies Project[],

	socials: [
		{ label: 'GitHub', url: 'https://github.com/lpzcode', icon: 'github' },
		{ label: 'LinkedIn', url: 'https://linkedin.com/in/lpzcode', icon: 'linkedin' },
		{ label: 'Twitter / X', url: 'https://twitter.com/lpzcode', icon: 'twitter' },
		{ label: 'Email', url: 'mailto:hello@example.com', icon: 'mail' }
	] satisfies Social[],

	cv: null as string | null
};