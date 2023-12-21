<script lang="ts">
	import '../app.css';
	import Header from '../components/Header.svelte';
	import Footer from '../components/Footer.svelte';
</script>

<!-- Google tag (gtag.js) -->
<svelte:head>
	<script async src="https://www.googletagmanager.com/gtag/js?id=G-XVCQ3XQLLQ"></script>
	<script>
		window.dataLayer = window.dataLayer || [];
		function gtag() {
			dataLayer.push(arguments);
		}
		gtag('js', new Date());
		gtag('config', 'G-XVCQ3XQLLQ');
	</script>
</svelte:head>

<Header />
<main>
	<slot />
</main>
<Footer />
