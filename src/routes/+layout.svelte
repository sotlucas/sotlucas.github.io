<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import Header from '../components/Header.svelte';
	import Footer from '../components/Footer.svelte';
	import Background from '../components/Background.svelte';
	import ThemeToggle from '../components/ThemeToggle.svelte';

	// Sections below the fold start hidden and fade in as they scroll into view. The ones already
	// visible on load keep the CSS fade-up from app.css.
	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;
					entry.target.classList.add('reveal-visible');
					observer.unobserve(entry.target);
				}
			},
			{ threshold: 0.1 }
		);

		document.querySelectorAll('main > section').forEach((section) => {
			if (section.getBoundingClientRect().top < window.innerHeight) return;
			section.classList.add('reveal');
			observer.observe(section);
		});

		return () => observer.disconnect();
	});
</script>

<svelte:head>
	<!-- Google tag (gtag.js) -->
	<!-- Google tag (gtag.js) -->
	<!-- Google tag (gtag.js) -->
	<!-- Google tag (gtag.js) -->
	<!-- Google tag (gtag.js) -->
	<script async src="https://www.googletagmanager.com/gtag/js?id=G-XVCQ3XQLLQ"></script>
	<script>
		window.dataLayer = window.dataLayer || [];
		function gtag() {
			dataLayer.push(arguments);
		}
		gtag('js', new Date());
		gtag('config', 'G-XVCQ3XQLLQ');
	</script>

	<!-- Google Ad Sense -->
	<!-- Google Ad Sense -->
	<!-- Google Ad Sense -->
	<!-- Google Ad Sense -->
	<!-- Google Ad Sense -->
	<script
		async
		src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1653150562949907"
		crossorigin="anonymous"
	></script>
</svelte:head>

<Background />

<div class="mx-auto max-w-3xl px-5 sm:px-6">
	<div class="flex justify-end"><ThemeToggle /></div>
	<Header />
	<main>
		<slot />
	</main>
	<Footer />
</div>
