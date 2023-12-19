<script lang="ts">
	import Project from '../components/Project.svelte';

	const projects = [
		{
			title: 'Bookstore',
			date: '2019-04-01',
			description:
				'A simple online store site to buy books. It was built with (almost) the entire MERN stack (just without React). And it was deployed on Heroku.',
			image: 'bookstore.png',
			links: [
				{
					name: 'Repo',
					url: 'https://github.com/sotlucas/bookstore'
				},
				{
					name: 'Demo',
					url: 'https://bookstore-practice.herokuapp.com/'
				}
			],
			tags: ['MongoDB', 'Express', 'Node']
		},
		{
			title: 'Algocraft',
			date: '2019-06-01',
			description:
				'A 2D game inspired by Minecraft. It was built with Java and JavaFX. Here I learned about Object Oriented Programming and Design Patterns.',
			image: 'algocraft.png',
			links: [
				{
					name: 'Repo',
					url: 'https://github.com/sotlucas/7507-algocraft'
				}
			],
			tags: ['Java', 'Object Oriented Programming', 'University']
		},
		{
			title: 'dTorrent',
			date: '2022-07-01',
			description:
				'University project that consists of a BitTorrent client & tracker implementation in Rust.',
			image: 'dtorrent.png',
			links: [
				{
					name: 'Repo',
					url: 'https://github.com/sotlucas/bittorrent-client'
				}
			],
			tags: ['Rust', 'Networking', 'Concurrency', 'University']
		},
		{
			title: 'Electric Field Visualizer',
			date: '2020-04-01',
			description:
				'An electric field visualizer built while I was studying the basics of electromagnetism.',
			image: 'electric-field-visualizer.png',
			links: [
				{
					name: 'Repo',
					url: 'https://github.com/sotlucas/campo-electrico'
				},
				{
					name: 'Demo',
					url: 'https://sotlucas.github.io/campo-electrico/'
				}
			],
			tags: ['JavaScript', 'P5.js', 'Physics', 'University']
		}
	];

	projects.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
</script>

<h2 class="text-3xl font-bold text-black mb-4 flex flex-col items-center justify-center mt-20">
	Projects
</h2>

{#each projects as project}
	<section class="py-10">
		<div class="mx-auto max-w-[1152px] px-4 sm:px-6">
			<Project {project} />
		</div>
	</section>
{/each}
