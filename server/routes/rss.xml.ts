function escapeXml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

export default defineEventHandler(async (event) => {
	const { siteUrl } = useRuntimeConfig(event).public;
	const [profile, posts] = await Promise.all([
		queryCollection(event, 'profile').first(),
		queryCollection(event, 'posts').where('draft', '=', false).order('date', 'DESC').all()
	]);

	const items = posts
		.map((post) => {
			const url = `${siteUrl}${post.path}`;
			return `		<item>
			<title>${escapeXml(post.title)}</title>
			<link>${url}</link>
			<guid isPermaLink="true">${url}</guid>
			<pubDate>${new Date(post.date).toUTCString()}</pubDate>
			<description>${escapeXml(post.summary)}</description>
		</item>`;
		})
		.join('\n');

	setHeader(event, 'content-type', 'application/rss+xml; charset=utf-8');

	return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
	<channel>
		<title>${escapeXml(profile?.name ?? '')} — Blog</title>
		<link>${siteUrl}/blog</link>
		<description>${escapeXml(profile?.description ?? '')}</description>
		<language>en</language>
		<atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml"/>
${items}
	</channel>
</rss>
`;
});
