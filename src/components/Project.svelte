<script lang="ts">
	import strftime from 'strftime';

	type Link = {
		name: string;
		url: string;
	};

	type Project = {
		title: string;
		date: string;
		description: string;
		image?: string;
		links: Link[];
		tags: string[];
	};

	export let project: Project;
</script>

<div class="grid grid-cols-3 gap-4 md:gap-8 lg:gap-12">
	<div class="col-span-3 md:col-span-2">
		<!-- Title -->
		<h3 class="text-black text-xl font-semibold">
			<span class="mr-1">{project.title}</span>
			<small class="whitespace-nowrap text-neutral-500 text-base font-normal"
				>{strftime.utc()('%B %Y', new Date(project.date))}</small
			>
		</h3>

		<!-- Tags -->
		<div>
			<div class="flex flex-wrap mt-2">
				{#each project.tags as tag}
					<span class="pill">{tag}</span>
				{/each}
			</div>
		</div>

		<!-- Description -->
		{@html project.description}

		<!-- Links -->
		<div class="flex flex-wrap mt-2">
			<span class="text-sm text-black font-bold mr-1.5">Links:</span>
			{#each project.links as link, i}
				<a
					href={link.url}
					target="_blank"
					rel="noopener noreferrer"
					class="text-sm font-medium text-neutral-500 hover:text-neutral-600 underline"
				>
					{link.name}
				</a>
				{#if i < project.links.length - 1}
					<span class="text-sm text-black font-bold mr-1">,</span>
				{/if}
			{/each}
		</div>
	</div>

	<div class="col-span-3 md:col-span-1">
		{#if project.image}
			<div class="flex justify-center">
				<a rel="external" href={`/images/${project.image}`}>
					<img
						src={`/images/${project.image}`}
						alt="{project.title} preview image"
						class="w-50% h-50% object-cover rounded-lg"
					/>
				</a>
			</div>
		{/if}
	</div>
</div>

<style lang="postcss">
	.pill {
		@apply flex items-center text-sm font-medium;
		@apply px-1.5 py-[1px] mr-1.5 mb-2 bg-neutral-100 rounded-full;
	}
</style>
