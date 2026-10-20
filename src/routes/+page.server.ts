import type { PageServerLoad } from './$types';

const FEED_URL = 'https://www.goodreads.com/review/list_rss/77713733?shelf=currently-reading';

export type Book = { title: string; author: string; url: string; image: string };

const field = (item: string, tag: string) =>
	item
		.match(new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${tag}>`))?.[1]
		.trim() ?? '';

// Runs at build time (prerender). If Goodreads is unreachable the section is simply omitted.
export const load: PageServerLoad = async ({ fetch }) => {
	try {
		const response = await fetch(FEED_URL);
		if (!response.ok) return { books: [] as Book[] };

		const xml = await response.text();
		const books: Book[] = xml
			.split('<item>')
			.slice(1)
			.map((item) => ({
				title: field(item, 'title'),
				author: field(item, 'author_name'),
				url: `https://www.goodreads.com/book/show/${field(item, 'book_id')}`,
				image: field(item, 'book_medium_image_url')
			}))
			.filter((book) => book.title);

		return { books };
	} catch {
		return { books: [] as Book[] };
	}
};
