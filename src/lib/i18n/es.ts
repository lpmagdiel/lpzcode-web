export const es = {
	nav: {
		work: 'Trabajo',
		about: 'Sobre mí',
		skills: 'Skills',
		contact: 'Contacto',
		skip: 'Saltar al contenido',
		label: 'Principal'
	},
	hero: {
		eyebrow: 'Magdiel López, desarrollador front-end',
		title1: 'Diseño y construyo',
		title2: 'interfaces con',
		title2em: 'carácter',
		subtitle: 'Hago aplicaciones web, juegos y herramientas de código abierto desde Barcelona.',
		ctaWork: 'Ver trabajo ↓',
		ctaContact: 'Hablemos'
	},
	projects: {
		eyebrow: '§ 01 — Trabajo',
		title: 'Proyectos recientes',
		featured: 'Destacado',
		play: 'Jugar ahora',
		demo: 'Abrir',
		code: 'Código',
		archive: 'Proyectos anteriores',
		more: 'Más trabajo en GitHub',
		consoleAlt: 'Quesillo Console en un móvil: consola amarilla con una carrera de karts en pantalla'
	},
	about: {
		eyebrow: '§ 02 — Sobre mí',
		title: 'Front-end hecho con oficio',
		body: [
			'Trabajo en la intersección entre diseño editorial e ingeniería. Me obsesionan los detalles tipográficos, las animaciones con propósito y el rendimiento.',
			'Herramientas favoritas: Svelte, TypeScript y CSS que se comporta. También me defiendo en Node, Go y Python cuando el proyecto lo pide.'
		]
	},
	skills: {
		eyebrow: '§ 03 — Skills',
		title: 'Stack y herramientas',
		languages: 'Lenguajes',
		frameworks: 'Frameworks y librerías',
		tools: 'Herramientas y plataformas'
	},
	contact: {
		eyebrow: '§ 04 — Contacto',
		title: '¿Alguna idea en mente?',
		body: 'Estoy disponible para colaboraciones, trabajo freelance y proyectos interesantes.',
		emailCta: 'Enviar email',
		socials: 'También estoy en'
	},
	footer: {
		builtWith: 'Construido con SvelteKit + GSAP.',
		hosted: 'Hospedado en VPS con Dokploy.'
	},
	a11y: {
		themeToggle: 'Cambiar tema',
		langToggle: 'Cambiar idioma',
		openMenu: 'Abrir menú',
		closeMenu: 'Cerrar menú',
		dark: 'Oscuro',
		light: 'Claro'
	},
	meta: {
		title: 'Magdiel López — Desarrollador front-end',
		description: 'Portfolio de Magdiel López, desarrollador front-end en Barcelona: aplicaciones web, juegos y herramientas de código abierto.'
	}
} as const;

export type EsDict = typeof es;
