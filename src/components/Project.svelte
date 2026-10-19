<script lang="ts">
	import { base } from '$app/paths';
	import strftime from 'strftime';
	import type { Project } from '$lib/projects';

	export let project: Project;
</script>

<article class="grid grid-cols-3 gap-4 md:gap-8">
	<div class={project.image ? 'col-span-3 md:col-span-2' : 'col-span-3'}>
		<h3 class="text-xl font-semibold text-neutral-900">
			<span class="mr-1">{project.title}</span>
			<small class="whitespace-nowrap text-base font-normal text-neutral-500"
				>{strftime.utc()('%B %Y', new Date(project.date))}</small
			>
		</h3>

		<div class="mt-2 flex flex-wrap gap-1.5">
			{#each project.tags as tag}
				<span class="rounded-full bg-neutral-100 px-2 py-0.5 text-sm text-neutral-600">{tag}</span>
			{/each}
		</div>

		<div class="mt-3 leading-7 text-neutral-700">
			{@html project.description}
		</div>

		<div class="mt-3 flex flex-wrap gap-x-4 text-sm">
			{#each project.links as link}
				<a
					href={link.url}
					target="_blank"
					rel="noopener noreferrer"
					class="font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-900"
				>
					{link.name} ↗
				</a>
			{/each}
		</div>
	</div>

	{#if project.image}
		<div class="col-span-3 md:col-span-1">
			<a rel="external" href={`${base}/images/${project.image}`}>
				<img
					src={`${base}/images/${project.image}`}
					alt="{project.title} preview"
					class="w-full rounded-lg border border-neutral-200 object-cover"
				/>
			</a>
		</div>
	{/if}
</article>
