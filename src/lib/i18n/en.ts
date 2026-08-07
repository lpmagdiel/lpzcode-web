export const en = {
	nav: {
		work: 'Work',
		about: 'About',
		skills: 'Skills',
		contact: 'Contact',
		skip: 'Skip to content'
	},
	hero: {
		eyebrow: 'Portfolio — 2026',
		title1: 'I design and build',
		title2: 'interfaces with',
		title2em: 'character',
		subtitle:
			'Front-end developer focused on editorial, animated and fast web experiences. From La Plata to the world.',
		ctaWork: 'See work ↓',
		ctaContact: "Let's talk"
	},
	about: {
		eyebrow: '§ 01 — About',
		title: 'A front-end craftsperson',
		body: [
			'I work at the intersection of editorial design and engineering. I obsess over typographic details, purposeful animations and performance.',
			'Favorite tools: Svelte, TypeScript and well-behaved CSS. Also comfortable with Node, Go and Python when the project calls for it.'
		],
		highlights: [
			{ label: 'Years building web', value: '5+' },
			{ label: 'Projects shipped', value: '30+' },
			{ label: 'Based in', value: 'La Plata, AR' }
		]
	},
	skills: {
		eyebrow: '§ 02 — Skills',
		title: 'Stack & tools',
		languages: 'Languages',
		frameworks: 'Frameworks & libraries',
		tools: 'Tools & platforms'
	},
	projects: {
		eyebrow: '§ 03 — Selected work',
		title: 'Recent projects',
		viewProject: 'View project',
		viewCode: 'Code',
		more: 'More work on GitHub'
	},
	contact: {
		eyebrow: '§ 04 — Contact',
		title: 'Got an idea?',
		body: 'I’m available for collaborations, freelance and interesting projects. Drop me a line and let’s build something.',
		emailCta: 'Send email',
		socials: 'Also find me on'
	},
	footer: {
		builtWith: 'Built with SvelteKit + GSAP.',
		hosted: 'Hosted on VPS via Dokploy.',
		rights: 'All rights reserved.'
	},
	a11y: {
		themeToggle: 'Toggle theme',
		langToggle: 'Toggle language',
		openMenu: 'Open menu',
		closeMenu: 'Close menu'
	}
} as const;

export type EnDict = typeof en;