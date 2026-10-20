import { CV_URL, NAME, PROFILES, ROLE, SITE_URL, SUMMARY, allProjects, plainText } from '$lib/site';

export const prerender = true;

const firstLine = (text: string) => plainText(text).split('\n')[0];

export const GET = () => {
	const projects = allProjects.map((project) => {
		const links = project.links.map((link) => `[${link.name}](${link.url})`).join(', ');
		return `- **${project.title}** (${project.date.slice(0, 4)}): ${firstLine(
			project.description
		)} ${links}`;
	});

	const body = `# ${NAME}

> ${ROLE}. ${SUMMARY}

## About

- [Personal site](${SITE_URL}/): intro, projects and what I'm currently reading
- [CV (PDF)](${CV_URL})
${PROFILES.map((profile) => `- [${profile.name}](${profile.url})`).join('\n')}

## Projects

${projects.join('\n')}

## Optional

- [Full site content in one file](${SITE_URL}/llms-full.txt)
`;

	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
