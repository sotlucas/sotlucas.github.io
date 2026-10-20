<script lang="ts">
	import type { Book } from '../routes/+page.server';

	export let books: Book[];
</script>

{#if books.length}
	<section class="mt-20" aria-labelledby="reading">
		<h2
			id="reading"
			class="text-sm font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400"
		>
			Currently reading
		</h2>
		<ul class="mt-6 space-y-4">
			{#each books as book (book.url)}
				<li class="flex items-center gap-4">
					{#if book.image}
						<img
							src={book.image}
							alt=""
							loading="lazy"
							class="h-20 w-14 shrink-0 rounded object-cover shadow-sm"
						/>
					{/if}
					<div>
						<a
							href={book.url}
							target="_blank"
							rel="noopener noreferrer"
							class="font-semibold text-neutral-900 dark:text-neutral-100 underline decoration-neutral-300 dark:decoration-neutral-600 underline-offset-4 hover:decoration-neutral-900 dark:hover:decoration-neutral-100"
							>{book.title}</a
						>
						<p class="text-sm text-neutral-500 dark:text-neutral-400">{book.author}</p>
					</div>
				</li>
			{/each}
		</ul>
		<p class="mt-4 text-sm">
			<a
				href="https://www.goodreads.com/sotlucas"
				target="_blank"
				rel="noopener noreferrer"
				class="font-medium text-neutral-900 dark:text-neutral-100 underline decoration-neutral-300 dark:decoration-neutral-600 underline-offset-4 hover:decoration-neutral-900 dark:hover:decoration-neutral-100"
				>More on Goodreads ↗</a
			>
		</p>
	</section>
{/if}
