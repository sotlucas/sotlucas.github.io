<script lang="ts">
	import { onMount } from 'svelte';

	let dark = false;

	// Follows the OS preference until the user picks a theme explicitly.
	onMount(() => {
		dark = document.documentElement.classList.contains('dark');

		const media = window.matchMedia('(prefers-color-scheme: dark)');
		const onChange = (event: MediaQueryListEvent) => {
			if (localStorage.getItem('theme')) return;
			apply(event.matches);
		};
		media.addEventListener('change', onChange);
		return () => media.removeEventListener('change', onChange);
	});

	const apply = (value: boolean) => {
		dark = value;
		document.documentElement.classList.toggle('dark', value);
	};

	const toggle = () => {
		apply(!dark);
		try {
			localStorage.setItem('theme', dark ? 'dark' : 'light');
		} catch {}
	};
</script>

<button
	type="button"
	on:click={toggle}
	class="rounded-md p-2 text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
	aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
>
	<svg
		viewBox="0 0 24 24"
		class="h-5 w-5"
		fill="none"
		stroke="currentColor"
		stroke-width="1.75"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		{#if dark}
			<circle cx="12" cy="12" r="4" />
			<path
				d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
			/>
		{:else}
			<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
		{/if}
	</svg>
</button>
