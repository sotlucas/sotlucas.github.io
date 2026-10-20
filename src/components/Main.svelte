<script lang="ts">
	import Project from '../components/Project.svelte';
	import { featuredProjects, earlierProjects } from '$lib/projects';

	const byDate = (a: { date: string }, b: { date: string }) =>
		new Date(b.date).getTime() - new Date(a.date).getTime();

	const projects = [...featuredProjects].sort(byDate);
</script>

<section class="mt-20" aria-labelledby="projects">
	<h2
		id="projects"
		class="text-sm font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400"
	>
		Selected projects
	</h2>

	<div class="mt-10 space-y-14">
		{#each projects as project (project.title)}
			<Project {project} />
		{/each}
	</div>
</section>

<section class="mt-20" aria-labelledby="earlier">
	<h2
		id="earlier"
		class="text-sm font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400"
	>
		Earlier work
	</h2>
	<ul class="mt-6 divide-y divide-neutral-200 dark:divide-neutral-800">
		{#each [...earlierProjects].sort(byDate) as project}
			<li class="py-4">
				<div class="flex flex-wrap items-baseline justify-between gap-x-4">
					<h3 class="font-semibold text-neutral-900 dark:text-neutral-100">{project.title}</h3>
					<span class="text-sm text-neutral-500 dark:text-neutral-400"
						>{project.date.slice(0, 4)}</span
					>
				</div>
				<p class="mt-1 text-neutral-700 dark:text-neutral-300">{project.description}</p>
				<div class="mt-2 flex flex-wrap gap-x-4 text-sm">
					{#each project.links as link}
						<a
							href={link.url}
							target="_blank"
							rel="noopener noreferrer"
							class="font-medium text-neutral-900 dark:text-neutral-100 underline decoration-neutral-300 dark:decoration-neutral-600 underline-offset-4 hover:decoration-neutral-900 dark:hover:decoration-neutral-100"
						>
							{link.name} ↗
						</a>
					{/each}
				</div>
			</li>
		{/each}
	</ul>
</section>
