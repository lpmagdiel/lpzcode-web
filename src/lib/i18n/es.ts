export const es = {
	nav: {
		work: 'Trabajo',
		about: 'Sobre mí',
		skills: 'Skills',
		contact: 'Contacto',
		skip: 'Saltar al contenido'
	},
	hero: {
		eyebrow: 'Portfolio — 2026',
		title1: 'Diseño y construyo',
		title2: 'interfaces con',
		title2em: 'carácter',
		subtitle:
			'Desarrollador front-end enfocado en experiencias web editoriales, animadas y rápidas. De La Plata al mundo.',
		ctaWork: 'Ver trabajo ↓',
		ctaContact: 'Hablemos'
	},
	about: {
		eyebrow: '§ 01 — Sobre mí',
		title: 'Un craftsperson del front-end',
		body: [
			'Trabajo en la intersección entre diseño editorial e ingeniería. Me obsesionan los detalles tipográficos, las animaciones con propósito y el rendimiento.',
			'Herramientas favoritas: Svelte, TypeScript y CSS que se comporta. También me defiendo en Node, Go y Python cuando el proyecto lo pide.'
		],
		highlights: [
			{ label: 'Años construyendo web', value: '5+' },
			{ label: 'Proyectos shipped', value: '30+' },
			{ label: 'Basado en', value: 'La Plata, AR' }
		]
	},
	skills: {
		eyebrow: '§ 02 — Skills',
		title: 'Stack & herramientas',
		languages: 'Lenguajes',
		frameworks: 'Frameworks & librerías',
		tools: 'Herramientas & plataformas'
	},
	projects: {
		eyebrow: '§ 03 — Trabajo seleccionado',
		title: 'Proyectos recientes',
		viewProject: 'Ver proyecto',
		viewCode: 'Código',
		more: 'Más trabajo en GitHub'
	},
	contact: {
		eyebrow: '§ 04 — Contacto',
		title: '¿Tenés una idea?',
		body: 'Estoy disponible para colaboraciones, freelance y proyectos interesantes. Escribime y armamos algo.',
		emailCta: 'Enviar email',
		socials: 'También estoy en'
	},
	footer: {
		builtWith: 'Construido con SvelteKit + GSAP.',
		hosted: 'Hospedado en VPS con Dokploy.',
		rights: 'Todos los derechos reservados.'
	},
	a11y: {
		themeToggle: 'Cambiar tema',
		langToggle: 'Cambiar idioma',
		openMenu: 'Abrir menú',
		closeMenu: 'Cerrar menú'
	}
} as const;

export type EsDict = typeof es;