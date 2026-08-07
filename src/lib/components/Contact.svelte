<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { dict } from '$lib/i18n';
	import { loadGSAP, prefersReducedMotion } from '$lib/utils/motion';
	import { portfolio } from '$lib/data/portfolio';

	let sectionEl: HTMLElement | undefined = $state();
	let headerEl: HTMLElement | undefined = $state();
	let emailWrapEl: HTMLElement | undefined = $state();
	let socialsEl: HTMLElement | undefined = $state();

	let d = $derived($dict);

	function handleMove(e: MouseEvent) {
		if (!emailWrapEl) return;
		const rect = emailWrapEl.getBoundingClientRect();
		const x = e.clientX - (rect.left + rect.width / 2);
		const y = e.clientY - (rect.top + rect.height / 2);
		const distance = Math.sqrt(x * x + y * y);
		const radius = Math.max(rect.width, rect.height) * 0.6;

		if (distance < radius) {
			const strength = 0.25;
			emailWrapEl.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
		} else {
			emailWrapEl.style.transform = 'translate(0, 0)';
		}
	}

	function handleLeave() {
		if (!emailWrapEl) return;
		emailWrapEl.style.transform = 'translate(0, 0)';
	}

	let cleanup: (() => void) | undefined;

	onMount(async () => {
		if (!browser || !sectionEl || prefersReducedMotion()) return;

		const lib = await loadGSAP();
		if (!lib) return;
		const { gsap } = lib;

		const ctx = gsap.context(() => {
			if (headerEl) {
				gsap.fromTo(
					headerEl.children,
					{ opacity: 0, y: 30 },
					{
						opacity: 1,
						y: 0,
						duration: 0.8,
						stagger: 0.12,
						ease: 'power3.out',
						scrollTrigger: { trigger: headerEl, start: 'top 85%' }
					}
				);
			}

			if (socialsEl) {
				const items = socialsEl.querySelectorAll('li');
				gsap.fromTo(
					items,
					{ opacity: 0, y: 20 },
					{
						opacity: 1,
						y: 0,
						duration: 0.6,
						stagger: 0.08,
						ease: 'power3.out',
						scrollTrigger: { trigger: socialsEl, start: 'top 90%' }
					}
				);
			}
		}, sectionEl);

		const supportsHover = window.matchMedia('(hover: hover)').matches;
		if (supportsHover) {
			window.addEventListener('mousemove', handleMove);
			emailWrapEl?.addEventListener('mouseleave', handleLeave);
		}

		cleanup = () => {
			ctx.revert();
			window.removeEventListener('mousemove', handleMove);
			emailWrapEl?.removeEventListener('mouseleave', handleLeave);
		};
	});

	onDestroy(() => {
		cleanup?.();
	});
</script>

<section id="contact" class="contact" bind:this={sectionEl} aria-labelledby="contact-title">
	<div class="container">
		<header class="header" bind:this={headerEl}>
			<div class="eyebrow mono">{d.contact.eyebrow}</div>
			<h2 id="contact-title" class="title">{d.contact.title}</h2>
			<p class="body">{d.contact.body}</p>
		</header>

		<div class="email-wrap">
			<a
				class="email"
				href={`mailto:${portfolio.person.email}`}
				bind:this={emailWrapEl}
				data-magnetic
			>
				<span class="email-text">{portfolio.person.email}</span>
				<span class="email-arrow">↗</span>
			</a>
			<div class="email-meta mono">
				<span>{d.contact.emailCta}</span>
			</div>
		</div>

		<div class="socials-wrap">
			<div class="socials-label mono">{d.contact.socials}</div>
			<ul class="socials" bind:this={socialsEl}>
				{#each portfolio.socials as social (social.url)}
					<li>
						<a class="social-link" href={social.url} target="_blank" rel="noopener noreferrer">
							<span class="social-icon" aria-hidden="true">●</span>
							<span class="social-label">{social.label}</span>
							<span class="social-arrow">↗</span>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<style>
	.contact {
		padding-block: var(--space-3xl);
		min-height: 80vh;
		display: flex;
		align-items: center;
	}

	.contact > .container {
		width: 100%;
	}

	.header {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		margin-bottom: var(--space-2xl);
		max-width: 800px;
	}

	.eyebrow {
		color: var(--color-muted);
	}

	.title {
		font-family: var(--font-display);
		font-size: var(--fs-h1);
		line-height: 1;
		letter-spacing: -0.03em;
		color: var(--color-fg);
	}

	.body {
		max-width: 56ch;
		font-size: var(--fs-h3);
		color: var(--color-fg-soft);
		font-weight: 300;
		line-height: 1.4;
	}

	.email-wrap {
		position: relative;
		margin-block: var(--space-2xl);
		padding-block: var(--space-xl);
		border-block: 1px solid var(--color-line);
		text-align: center;
	}

	.email {
		display: inline-flex;
		align-items: center;
		gap: var(--space-md);
		font-family: var(--font-display);
		font-size: clamp(1.75rem, 5vw, 3.5rem);
		color: var(--color-fg);
		font-style: italic;
		letter-spacing: -0.02em;
		transition: color var(--dur-fast) var(--ease-soft);
		will-change: transform;
		text-align: center;
	}

	.email:hover {
		color: var(--color-accent);
	}

	.email-text {
		position: relative;
	}

	.email-text::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: -4px;
		height: 1px;
		background: currentColor;
		transform: scaleX(0);
		transform-origin: right center;
		transition: transform var(--dur) var(--ease);
	}

	.email:hover .email-text::after {
		transform: scaleX(1);
		transform-origin: left center;
	}

	.email-arrow {
		font-family: var(--font-mono);
		font-size: 1.5rem;
		color: var(--color-accent);
		transition: transform var(--dur-fast) var(--ease-soft);
	}

	.email:hover .email-arrow {
		transform: translate(4px, -4px);
	}

	.email-meta {
		display: block;
		text-align: center;
		color: var(--color-muted);
		margin-top: var(--space-md);
	}

	.socials-wrap {
		margin-top: var(--space-2xl);
	}

	.socials-label {
		color: var(--color-muted);
		margin-bottom: var(--space-md);
	}

	.socials {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 0;
	}

	.socials li {
		border-top: 1px solid var(--color-line);
	}

	.social-link {
		display: grid;
		grid-template-columns: auto 1fr auto;
		gap: var(--space-md);
		align-items: center;
		padding: var(--space-md) 0;
		transition: padding var(--dur-fast) var(--ease-soft);
	}

	.social-link:hover {
		padding-inline-start: var(--space-xs);
	}

	.social-icon {
		color: var(--color-muted);
		font-size: 0.5rem;
		transition: color var(--dur-fast) var(--ease-soft);
	}

	.social-link:hover .social-icon {
		color: var(--color-accent);
	}

	.social-label {
		font-family: var(--font-display);
		font-size: var(--fs-h3);
		color: var(--color-fg);
	}

	.social-arrow {
		font-family: var(--font-mono);
		color: var(--color-muted);
		transition:
			color var(--dur-fast) var(--ease-soft),
			transform var(--dur-fast) var(--ease-soft);
	}

	.social-link:hover .social-arrow {
		color: var(--color-accent);
		transform: translate(3px, -3px);
	}

	@media (max-width: 600px) {
		.socials {
			grid-template-columns: 1fr;
		}
	}
</style>