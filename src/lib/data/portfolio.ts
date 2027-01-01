/**
 * EDITABLE CONTENT
 * Datos personales, proyectos, skills y redes.
 * Los textos de la interfaz viven en src/lib/i18n/{es,en}.ts.
 */

export type Localized = { es: string; en: string };

export type Project = {
	slug: string;
	title: string;
	description: Localized;
	technologies: string[];
	year: string;
	/** Demo o web del proyecto; si falta, se enlaza el repositorio */
	link?: string;
	repo?: string;
};

export type Social = {
	label: string;
	url: string;
};

export const portfolio = {
	person: {
		name: 'Magdiel López',
		handle: 'lpzcode',
		email: 'hello@lpzstudio.com'
	},

	about: {
		highlights: [
			{ label: { es: 'Años construyendo web', en: 'Years building for the web' }, value: '8+' },
			{ label: { es: 'Proyectos publicados', en: 'Projects shipped' }, value: '30+' },
			{ label: { es: 'España', en: 'Spain' }, value: 'Barcelona' }
		]
	},

	skills: {
		languages: ['TypeScript', 'JavaScript', 'HTML', 'CSS'],
		frameworks: ['Svelte', 'SvelteKit', 'React', 'Node.js'],
		tools: {
			es: ['Vite', 'GSAP', 'Lenis', 'Git', 'Docker', 'Nginx', 'Dokploy', 'IA', 'MariaDB', 'Redis', 'Vercel', 'Cloudflare'],
			en: ['Vite', 'GSAP', 'Lenis', 'Git', 'Docker', 'Nginx', 'Dokploy', 'AI', 'MariaDB', 'Redis', 'Vercel', 'Cloudflare']
		}
	},

	/** Proyecto destacado. Las capturas están en src/lib/assets/quesillo */
	featured: {
		slug: 'quesillo-console',
		title: 'Quesillo Console',
		description: {
			es: 'Una consola de bolsillo en pixel art que se abre en el navegador. Más de 40 juegos, muchos inspirados en leyendas, volcanes y fiestas de Nicaragua. Se puede instalar en el móvil y jugar en línea con amigos.',
			en: 'A pixel-art handheld console that runs in the browser. Over 40 games, many inspired by the legends, volcanoes and festivities of Nicaragua. Install it on your phone and play online with friends.'
		},
		technologies: ['TypeScript', 'NacatamalOn', 'WebGPU', 'PWA'],
		year: '2026',
		link: 'https://quesilloconsole.com'
	} satisfies Project,

	/** Proyectos actuales, con tarjeta propia */
	projects: [
		{
			slug: 'metrikwork',
			title: 'MetrikWork',
			description: {
				es: 'Aplicación web para gestionar equipos, jornadas y horas de trabajo.',
				en: 'Web app for managing teams, shifts and working hours.'
			},
			technologies: ['Svelte', 'Firebase', 'Vite'],
			year: '2026',
			link: 'https://metrik-work.vercel.app',
			repo: 'https://github.com/lpmagdiel/MetrikWork'
		},
		{
			slug: 'reformacalc',
			title: 'ReformaCalc',
			description: {
				es: 'Calculadora de materiales para reformas: paredes, techos, suelos y baños.',
				en: 'Materials calculator for renovations: walls, ceilings, floors and bathrooms.'
			},
			technologies: ['Svelte', 'Vite', 'PWA'],
			year: '2026',
			link: 'https://reforma-calc-teal.vercel.app',
			repo: 'https://github.com/lpmagdiel/ReformaCalc'
		},
		{
			slug: 'fact2ra',
			title: 'fact2ra',
			description: {
				es: 'Control de facturas emitidas para autónomos, con IVA, IRPF y resumen trimestral.',
				en: 'Invoice tracking for freelancers in Spain, with VAT, income tax and quarterly summaries.'
			},
			technologies: ['SvelteKit', 'Express', 'SQLite'],
			year: '2026',
			repo: 'https://github.com/lpmagdiel/fact2ra'
		},
		{
			slug: 'inteliocr',
			title: 'inteliOCR',
			description: {
				es: 'API que lee recibos y facturas en imagen o PDF y devuelve sus datos en JSON.',
				en: 'API that reads receipts and invoices from images or PDFs and returns their data as JSON.'
			},
			technologies: ['Node.js', 'Express', 'Tesseract.js'],
			year: '2026',
			repo: 'https://github.com/lpmagdiel/inteliOCR'
		}
	] satisfies Project[] as Project[],

	/** Proyectos anteriores, en lista compacta */
	archive: [
		{
			slug: 'timersup',
			title: 'TimersUp',
			description: { es: 'Registro de tiempos de trabajo con temporizadores.', en: 'Work time tracking with timers.' },
			technologies: ['Svelte'],
			year: '2024',
			repo: 'https://github.com/lpmagdiel/timersup'
		},
		{
			slug: 'myxtime',
			title: 'MyXTime',
			description: { es: 'Calculadora sencilla de horas.', en: 'Simple hours calculator.' },
			technologies: ['Svelte'],
			year: '2024',
			repo: 'https://github.com/lpmagdiel/myxtime'
		},
		{
			slug: 'imgenerator',
			title: 'imGenerator',
			description: { es: 'Generador de imágenes de prueba.', en: 'Placeholder image generator.' },
			technologies: ['TypeScript'],
			year: '2022',
			repo: 'https://github.com/lpmagdiel/imGenerator'
		},
		{
			slug: 'timerjs',
			title: 'TimerJS',
			description: { es: 'Librería para manejar varios temporizadores con pocos recursos.', en: 'Library for running many timers with few resources.' },
			technologies: ['JavaScript'],
			year: '2021',
			repo: 'https://github.com/lpmagdiel/timerjs'
		},
		{
			slug: 'stockero',
			title: 'Stockero',
			description: { es: 'Etiquetado de fotos para bancos de imágenes.', en: 'Photo tagging for stock image sites.' },
			technologies: ['JavaScript'],
			year: '2020',
			link: 'https://lpmagdiel.github.io/stockero/',
			repo: 'https://github.com/lpmagdiel/stockero'
		},
		{
			slug: 'local2json',
			title: 'Local2JSON',
			description: { es: 'Librería para guardar y procesar datos en Local Storage.', en: 'Library for storing and processing data in Local Storage.' },
			technologies: ['JavaScript'],
			year: '2020',
			repo: 'https://github.com/lpmagdiel/local2json'
		},
		{
			slug: 'quesillo',
			title: 'Quesillo.js',
			description: { es: 'Alternativa minimalista a jQuery.', en: 'Minimalist jQuery alternative.' },
			technologies: ['JavaScript'],
			year: '2018',
			repo: 'https://github.com/lpmagdiel/quesillo'
		}
	] satisfies Project[] as Project[],

	github: 'https://github.com/lpmagdiel',

	socials: [
		{ label: 'GitHub', url: 'https://github.com/lpmagdiel' },
		{ label: 'YouTube', url: 'https://www.youtube.com/@MagdielLopezM' },
		{ label: 'LinkedIn', url: 'https://linkedin.com/in/lpzmagdiel' },
		{ label: 'Twitter / X', url: 'https://twitter.com/MagdielOmarLpez' }
	] satisfies Social[]
};
