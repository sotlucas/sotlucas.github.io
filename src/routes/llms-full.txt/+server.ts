import { CV_URL, NAME, PROFILES, ROLE, SITE_URL, SUMMARY, allProjects, plainText } from '$lib/site';

export const prerender = true;

export const GET = () => {
	const projects = allProjects.map((project) => {
		const links = project.links.map((link) => `- ${link.name}: ${link.url}`).join('\n');
		return `### ${project.title} (${project.date.slice(0, 7)})

Tags: ${project.tags.join(', ')}

${plainText(project.description)}

${links}`;
	});

	const body = `# ${NAME}

> ${ROLE}. ${SUMMARY}

Site: ${SITE_URL}/
CV: ${CV_URL}
${PROFILES.map((profile) => `${profile.name}: ${profile.url}`).join('\n')}
Email: lucasnsotelog@gmail.com

## Projects

${projects.join('\n\n')}
`;

	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
