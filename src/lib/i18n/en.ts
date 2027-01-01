export const en = {
	nav: {
		work: 'Work',
		about: 'About',
		skills: 'Skills',
		contact: 'Contact',
		skip: 'Skip to content',
		label: 'Primary'
	},
	hero: {
		eyebrow: 'Magdiel López, front-end developer',
		title1: 'I design and build',
		title2: 'interfaces with',
		title2em: 'character',
		subtitle: 'I make web apps, games and open source tools from Barcelona.',
		ctaWork: 'See work ↓',
		ctaContact: 'Let’s talk'
	},
	projects: {
		eyebrow: '§ 01 — Work',
		title: 'Recent projects',
		featured: 'Featured',
		play: 'Play now',
		demo: 'Open',
		code: 'Code',
		archive: 'Earlier projects',
		more: 'More work on GitHub',
		consoleAlt: 'Quesillo Console on a phone: a yellow handheld with a kart race on screen'
	},
	about: {
		eyebrow: '§ 02 — About',
		title: 'Front-end, carefully crafted',
		body: [
			'I work at the intersection of editorial design and engineering. I obsess over typographic details, purposeful animations and performance.',
			'Favorite tools: Svelte, TypeScript and well-behaved CSS. Also comfortable with Node, Go and Python when the project calls for it.'
		]
	},
	skills: {
		eyebrow: '§ 03 — Skills',
		title: 'Stack and tools',
		languages: 'Languages',
		frameworks: 'Frameworks and libraries',
		tools: 'Tools and platforms'
	},
	contact: {
		eyebrow: '§ 04 — Contact',
		title: 'Got an idea?',
		body: 'I’m available for collaborations, freelance work and interesting projects.',
		emailCta: 'Send email',
		socials: 'Also find me on'
	},
	footer: {
		builtWith: 'Built with SvelteKit + GSAP.',
		hosted: 'Hosted on a VPS via Dokploy.'
	},
	a11y: {
		themeToggle: 'Toggle theme',
		langToggle: 'Toggle language',
		openMenu: 'Open menu',
		closeMenu: 'Close menu',
		dark: 'Dark',
		light: 'Light'
	},
	meta: {
		title: 'Magdiel López — Front-end developer',
		description: 'Portfolio of Magdiel López, front-end developer in Barcelona: web apps, games and open source tools.'
	}
} as const;

export type EnDict = typeof en;
