<script lang="ts">
	import Main from '../components/Main.svelte';
	import Reading from '../components/Reading.svelte';
	import {
		CV_URL,
		NAME,
		PROFILES,
		ROLE,
		SITE_URL,
		SUMMARY,
		allProjects,
		plainText
	} from '$lib/site';
	import type { PageData } from './$types';

	export let data: PageData;

	const jsonLd = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Person',
				'@id': `${SITE_URL}/#person`,
				name: NAME,
				jobTitle: ROLE,
				description: SUMMARY,
				url: `${SITE_URL}/`,
				email: 'mailto:lucasnsotelog@gmail.com',
				sameAs: PROFILES.map((profile) => profile.url),
				alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Buenos Aires' },
				worksFor: { '@type': 'Organization', name: 'Jobint', url: 'https://www.jobint.com/' },
				homeLocation: { '@type': 'Place', name: 'Buenos Aires, Argentina' },
				knowsAbout: [
					'Java',
					'Spring Boot',
					'React',
					'Microservices',
					'Distributed systems',
					'Search',
					'Applied AI'
				],
				subjectOf: { '@type': 'DigitalDocument', name: 'CV', url: CV_URL }
			},
			{
				'@type': 'WebSite',
				'@id': `${SITE_URL}/#website`,
				url: `${SITE_URL}/`,
				name: NAME,
				inLanguage: 'en',
				author: { '@id': `${SITE_URL}/#person` }
			},
			...allProjects.map((project) => ({
				'@type': 'CreativeWork',
				name: project.title,
				description: plainText(project.description).replace(/\n+/g, ' '),
				dateCreated: project.date,
				keywords: project.tags.join(', '),
				author: { '@id': `${SITE_URL}/#person` },
				url: project.links[0]?.url,
				sameAs: project.links.map((link) => link.url)
			}))
		]
	};

	// Escape "<" so the JSON can't close the script tag.
	const jsonLdTag = `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(
		/</g,
		'\\u003c'
	)}<\/script>`;
</script>

<svelte:head>
	<title>Lucas Sotelo · Senior Software Engineer</title>
	<meta
		name="description"
		content="Senior Software Engineer with 7 years of experience in backend, full stack and applied AI."
	/>
	<meta property="og:title" content="Lucas Sotelo · Senior Software Engineer" />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="{SITE_URL}/" />
	<meta property="og:site_name" content={NAME} />
	<meta
		property="og:description"
		content="Senior Software Engineer with 7 years of experience in backend, full stack and applied AI."
	/>
	<meta name="twitter:card" content="summary" />
	<meta name="author" content={NAME} />
	<link rel="canonical" href="{SITE_URL}/" />
	<link rel="alternate" type="text/plain" href="{SITE_URL}/llms.txt" title="llms.txt" />
	{@html jsonLdTag}
</svelte:head>

<Main />
<Reading books={data.books} />
