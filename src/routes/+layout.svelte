<script lang="ts">
	import '../app.css';
	import Header from '../components/Header.svelte';
	import Footer from '../components/Footer.svelte';
	import Background from '../components/Background.svelte';
	import ThemeToggle from '../components/ThemeToggle.svelte';
</script>

<svelte:head>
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
