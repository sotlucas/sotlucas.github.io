import type { PageServerLoad } from './$types';

// Goodreads' RSS feeds return 404, so the books are read from the public profile page.
const PROFILE_URL = 'https://www.goodreads.com/user/show/77713733';

export type Book = { title: string; author: string; url: string; image: string };

const entities: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };

const decode = (text: string) =>
	text.replace(/&(#\d+|amp|lt|gt|quot|apos);/g, (_, code: string) =>
		code.startsWith('#') ? String.fromCodePoint(Number(code.slice(1))) : entities[code]
	);

const match = (html: string, pattern: RegExp) => decode(html.match(pattern)?.[1].trim() ?? '');

// Runs at build time (prerender). If Goodreads is unreachable the section is simply omitted.
export const load: PageServerLoad = async ({ fetch }) => {
	let books: Book[] = [];

	try {
		const response = await fetch(PROFILE_URL);
		if (response.ok) {
			const html = await response.text();
			const section = html.split('id="currentlyReadingReviews"')[1]?.split('bigBox')[0] ?? '';

			books = section
				.split('class="Updates')
				.slice(1)
				.map((item) => {
					const path = match(item, /class="bookTitle" href="([^"]+)"/);
					return {
						title: match(item, /class="bookTitle"[^>]*>([^<]+)</),
						author: match(item, /class="authorName"[^>]*>([^<]+)</),
						url: `https://www.goodreads.com${path}`,
						image: match(item, /<img [^>]*src="([^"]+)"/)
					};
				})
				.filter((book) => book.title);
		}
	} catch {
		// Keep the empty list.
	}

	if (!books.length) console.warn('Goodreads: no books found, "Currently reading" is hidden.');

	return { books };
};
