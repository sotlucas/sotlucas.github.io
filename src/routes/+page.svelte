<script lang="ts">
	import Main from '../components/Main.svelte';
	import Reading from '../components/Reading.svelte';
	import type { PageData } from './$types';

	export let data: PageData;
</script>

<svelte:head>
	<title>Lucas Sotelo · Senior Software Engineer</title>
	<meta
		name="description"
		content="Senior Software Engineer with 7 years of experience in backend, full stack and applied AI."
	/>
	<meta property="og:title" content="Lucas Sotelo · Senior Software Engineer" />
	<meta property="og:type" content="website" />
</svelte:head>

<Main />
<Reading books={data.books} />
