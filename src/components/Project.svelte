<script lang="ts">
	import { base } from '$app/paths';
	import strftime from 'strftime';
	import type { Project } from '$lib/projects';

	export let project: Project;

	let dialog: HTMLDialogElement;

	// Clicks on the backdrop target the dialog itself, not its content.
	const closeOnBackdrop = (event: MouseEvent) => {
		if (event.target === dialog) dialog.close();
	};
</script>

<article class="grid grid-cols-3 gap-4 md:gap-8">
	<div class={project.image ? 'col-span-3 md:col-span-2' : 'col-span-3'}>
		<h3 class="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
			<span class="mr-1">{project.title}</span>
			<small class="whitespace-nowrap text-base font-normal text-neutral-500 dark:text-neutral-400"
				>{strftime.utc()('%B %Y', new Date(project.date))}</small
			>
		</h3>

		<div class="mt-2 flex flex-wrap gap-1.5">
			{#each project.tags as tag}
				<span
					class="rounded-full bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 text-sm text-neutral-600 dark:text-neutral-400"
					>{tag}</span
				>
			{/each}
		</div>

		<div class="mt-3 leading-7 text-neutral-700 dark:text-neutral-300">
			{@html project.description}
		</div>

		<div class="mt-3 flex flex-wrap gap-x-4 text-sm">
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
	</div>

	{#if project.image}
		<div class="col-span-3 md:col-span-1">
			<button
				type="button"
				on:click={() => dialog.showModal()}
				class="block w-full cursor-zoom-in"
				aria-label="Enlarge {project.title} preview"
			>
				<img
					src={`${base}/images/${project.image}`}
					alt="{project.title} preview"
					class="w-full rounded-lg border border-neutral-200 dark:border-neutral-800 object-cover"
				/>
			</button>
			<!-- svelte-ignore a11y-click-events-have-key-events a11y-no-noninteractive-element-interactions -->
			<dialog
				bind:this={dialog}
				on:click={closeOnBackdrop}
				class="m-auto max-h-[90vh] max-w-[90vw] cursor-zoom-out rounded-lg bg-transparent p-0 backdrop:bg-black/70 backdrop:backdrop-blur-sm"
			>
				<button type="button" on:click={() => dialog.close()} class="block cursor-zoom-out">
					<img
						src={`${base}/images/${project.image}`}
						alt="{project.title} preview, enlarged"
						class="max-h-[90vh] max-w-[90vw] rounded-lg object-contain"
					/>
				</button>
			</dialog>
		</div>
	{/if}
</article>

<style>
	@media (prefers-reduced-motion: no-preference) {
		dialog[open] {
			animation: zoom-in 0.25s cubic-bezier(0.16, 1, 0.3, 1);
		}

		dialog[open]::backdrop {
			animation: fade-in 0.25s ease-out;
		}
	}

	@keyframes zoom-in {
		from {
			opacity: 0;
			transform: scale(0.94) translateY(8px);
		}
	}

	@keyframes fade-in {
		from {
			opacity: 0;
		}
	}
</style>
