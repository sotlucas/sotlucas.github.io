import { earlierProjects, featuredProjects, type Project } from '$lib/projects';

export const SITE_URL = 'https://sotlucas.github.io';
export const NAME = 'Lucas Sotelo';
export const ROLE = 'Senior Software Engineer';
export const SUMMARY =
	'Software engineer based in Buenos Aires, graduated from the University of Buenos Aires (UBA). For the last seven years building backend and full stack products, mostly with Java, Spring Boot and React, with a focus on microservices and distributed systems, plus search and applied AI. Currently at Jobint.';

export const PROFILES = [
	{ name: 'GitHub', url: 'https://github.com/sotlucas' },
	{ name: 'LinkedIn', url: 'https://www.linkedin.com/in/sotlucas/' }
];

export const CV_URL = `${SITE_URL}/Lucas_Sotelo_EN.pdf`;

// Project descriptions are HTML for the page; plain text is what machines want.
export const plainText = (html: string) =>
	html
		.replace(/<br\s*\/?>/gi, '\n')
		.replace(/<[^>]+>/g, '')
		.split('\n')
		.map((line) => line.trim())
		.join('\n')
		.replace(/\n{3,}/g, '\n\n')
		.trim();

export const allProjects: Project[] = [...featuredProjects, ...earlierProjects].sort(
	(a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);
