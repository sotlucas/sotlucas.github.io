<script lang="ts">
	import { base } from '$app/paths';

	const links = [
		{ name: 'GitHub', url: 'https://github.com/sotlucas' },
		{ name: 'LinkedIn', url: 'https://www.linkedin.com/in/sotlucas/' },
		{ name: 'Email', url: 'mailto:lucasnsotelog@gmail.com' },
		{ name: 'CV', url: `${base}/Lucas_Sotelo_EN.pdf` }
	];
</script>

<header>
	<h1
		class="text-4xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-5xl"
	>
		Lucas Sotelo
	</h1>
	<p class="mt-2 text-lg text-neutral-500 dark:text-neutral-400">
		Senior Software Engineer · Buenos Aires
	</p>

	<div
		class="mt-8 space-y-4 text-base leading-7 text-neutral-700 dark:text-neutral-300 sm:text-lg sm:leading-8"
	>
		<p>
			I'm a software engineer, graduated from <a
				href="https://www.fi.uba.ar/"
				target="_blank"
				rel="noopener noreferrer"
				class="underline decoration-neutral-300 dark:decoration-neutral-600 underline-offset-4 transition-colors hover:decoration-neutral-900 dark:hover:decoration-neutral-100"
				>UBA</a
			>. For the last seven years I've been building backend and full stack products, mostly with
			Java, Spring Boot and React, with a focus on microservices and distributed systems, plus
			search and applied AI. I like owning a feature from design to measurable impact. Currently at
			<a
				href="https://www.jobint.com/"
				target="_blank"
				rel="noopener noreferrer"
				class="underline decoration-neutral-300 dark:decoration-neutral-600 underline-offset-4 transition-colors hover:decoration-neutral-900 dark:hover:decoration-neutral-100"
				>Jobint</a
			>.
		</p>
		<p>
			Outside of work I explore new music, play a few instruments, do calisthenics and read science
			fiction and business history.
		</p>
	</div>

	<nav class="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-base" aria-label="Contact">
		{#each links as link}
			<a
				href={link.url}
				target={link.url.startsWith('http') ? '_blank' : undefined}
				rel="noopener noreferrer"
				class="font-medium text-neutral-900 dark:text-neutral-100 underline decoration-neutral-300 dark:decoration-neutral-600 underline-offset-4 transition-colors hover:decoration-neutral-900 dark:hover:decoration-neutral-100"
			>
				{link.name}
			</a>
		{/each}
	</nav>
</header>
