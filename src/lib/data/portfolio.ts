/**
 * EDITABLE CONTENT
 * Reemplazá los placeholders con tu información real.
 * Las traducciones de strings largos viven en src/lib/i18n/{es,en}.ts.
 */

export type Project = {
	id: string;
	title: string;
	slug: string;
	category: string;
	technologies: string[];
	description: string;
	tags: string[];
	url?: string;
	link?: string;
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
		name: 'Magdiel López',
		handle: 'lpzstudio',
		role: 'Front-end Developer',
		location: 'Barcelona, España',
		email: 'hello@lpzstudio.com'
	},

	about: {
		highlights: [
			{ label_es: 'Años construyendo web', label_en: 'Years building web', value: '8+' },
			{ label_es: 'Proyectos shipped', label_en: 'Projects shipped', value: '30+' },
			{ label_es: 'Base en', label_en: 'Base in', value: 'Barcelona, ES' }
		]
	},

	skills: {
		languages: ['TypeScript', 'JavaScript', 'HTML', 'CSS'],
		frameworks: ['Svelte', 'SvelteKit', 'React', 'Node.js'],
		tools: ['Vite', 'GSAP', 'Lenis', 'Git', 'Docker', 'Nginx', 'Dokploy', 'IA', 'MariaDB', 'Redis', 'Vercel', 'Cloudflare']
	},

	projects: [
    {
      "id": "metrikwork",
      "title": "MetrikWork",
      "slug": "metrikwork",
      "description": "Aplicación web para la gestión de equipos, jornadas y horas de trabajo.",
      "category": "Web App",
      "technologies": [
        "Svelte",
        "TypeScript",
        "Vite",
        "PWA"
      ],
      "tags": [],
      "year": "2024",
      "link": "https://metrikwork.vercel.app/",
      "repo": "https://github.com/lpmagdiel/MetrikWork"
    },
    {
      "id": "reformacalc",
      "title": "ReformaCalc",
      "slug": "reformacalc",
      "description": "Calculadora de materiales para proyectos de reforma y construcción.",
      "category": "Web App",
      "technologies": [
        "Svelte",
        "TypeScript",
        "Vite",
        "PWA"
      ],
      "tags": [],
      "year": "2024",
      "link": "https://reforma-calc-teal.vercel.app/",
      "repo": "https://github.com/lpmagdiel/ReformaCalc"
    },
    {
      "id": "timersup",
      "title": "TimersUp",
      "slug": "timersup",
      "description": "Aplicación para registrar y controlar tiempos de trabajo mediante temporizadores.",
      "category": "Web App",
      "technologies": [
        "Svelte",
        "JavaScript",
        "PWA"
      ],
      "tags": [],
      "year": "2023",
      "repo": "https://github.com/lpmagdiel/timersup"
    },
    {
      "id": "quesillo",
      "title": "Quesillo.js",
      "slug": "quesillo",
      "description": "Alternativa minimalista a jQuery para proyectos pequeños y medianos.",
      "category": "JavaScript Library",
      "technologies": [
        "JavaScript"
      ],
      "tags": [],
      "year": "2022",
      "repo": "https://github.com/lpmagdiel/quesillo"
    },
    {
      "id": "local2json",
      "title": "Local2JSON",
      "slug": "local2json",
      "description": "Librería para almacenar información en Local Storage y facilitar su procesamiento y gestión.",
      "category": "JavaScript Library",
      "technologies": [
        "JavaScript",
        "LocalStorage"
      ],
      "tags": [],
      "year": "2021",
      "repo": "https://github.com/lpmagdiel/local2json"
    },
    {
      "id": "myxtime",
      "title": "MyXTime",
      "slug": "myxtime",
      "description": "Calculadora sencilla de horas desarrollada como aplicación web.",
      "category": "Web App",
      "technologies": [
        "Svelte",
        "JavaScript"
      ],
      "tags": [],
      "year": "2021",
      "repo": "https://github.com/lpmagdiel/myxtime"
    },
    {
      "id": "imgenerator",
      "title": "imGenerator",
      "slug": "imgenerator",
      "description": "Herramienta para generar imágenes dummy de forma rápida.",
      "category": "Developer Tool",
      "technologies": [
        "TypeScript"
      ],
      "tags": [],
      "year": "2021",
      "repo": "https://github.com/lpmagdiel/imGenerator"
    },
    {
      "id": "elementary-studio",
      "title": "Elementary Studio",
      "slug": "elementary-studio",
      "description": "Pequeño editor web desarrollado para experimentar con edición directamente desde el navegador.",
      "category": "Web App",
      "technologies": [
        "TypeScript"
      ],
      "tags": [],
      "year": "2020",
      "repo": "https://github.com/lpmagdiel/elementary-studio"
    },
    {
      "id": "temp-api",
      "title": "Temp API",
      "slug": "temp-api",
      "description": "Herramienta para crear APIs temporales de forma sencilla.",
      "category": "Developer Tool",
      "technologies": [
        "JavaScript",
        "API"
      ],
      "tags": [],
      "year": "2020",
      "repo": "https://github.com/lpmagdiel/temp-api"
    },
    {
      "id": "timerjs",
      "title": "TimerJS",
      "slug": "timerjs",
      "description": "Librería para gestionar múltiples temporizadores optimizando el consumo de memoria y recursos.",
      "category": "JavaScript Library",
      "technologies": [
        "JavaScript"
      ],
      "tags": [],
      "year": "2019",
      "repo": "https://github.com/lpmagdiel/timerjs"
    },
    {
      "id": "stockero",
      "title": "Stockero",
      "slug": "stockero",
      "description": "Herramienta para ayudar a fotógrafos a generar títulos, descripciones y palabras clave para fotografías destinadas a bancos de imágenes.",
      "category": "Web App",
      "technologies": [
        "JavaScript"
      ],
      "tags": [],
      "year": "2023",
      "repo": "https://github.com/lpmagdiel/stockero"
    },
    {
      "id": "phaser3cli-web",
      "title": "Phaser 3 CLI",
      "slug": "phaser3cli-web",
      "description": "Página web de información y documentación para una CLI relacionada con Phaser 3.",
      "category": "Web",
      "technologies": [
        "CSS",
        "Phaser 3"
      ],
      "tags": [],
      "year": "2019",
      "repo": "https://github.com/lpmagdiel/phaser3cli-web"
    },
    {
      "id": "lpzcode-web",
      "title": "LPZCode Web",
      "slug": "lpzcode-web",
      "description": "Landing page desarrollada para presentar un proyecto o servicio web.",
      "category": "Web",
      "technologies": [
        "Svelte"
      ],
      "tags": [],
      "year": "2024",
      "repo": "https://github.com/lpmagdiel/lpzcode-web"
    }
	] satisfies Project[],

	socials: [
		{ label: 'GitHub', url: 'https://github.com/lpmagdiel', icon: 'github' },
		{ label: 'LinkedIn', url: 'https://linkedin.com/in/lpzmagdiel', icon: 'linkedin' },
		{ label: 'Twitter / X', url: 'https://twitter.com/MagdielOmarLpez', icon: 'twitter' },
		{ label: 'Email', url: 'mailto:hello@lpzstudio.com', icon: 'mail' }
	] satisfies Social[],

	cv: null as string | null
};
