import { getEssays } from '../../lib/notion';

export const revalidate = 3600;

export async function GET() {
  const essays = await getEssays();
  
  const feed = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
<channel>
  <title>Vaibhav Sharma - Essays</title>
  <link>https://portfolio-seven-phi-upyxb1r2ja.vercel.app</link>
  <description>Insights on Fintech Infrastructure, AI Agents, and e/acc lean execution.</description>
  ${essays.map((essay: any) => `
  <item>
    <title>${essay.title.replace(/&/g, '&amp;')}</title>
    <link>${essay.link.replace(/&/g, '&amp;')}</link>
    <description>${essay.description.replace(/&/g, '&amp;')}</description>
    <pubDate>${new Date(essay.date).toUTCString()}</pubDate>
  </item>`).join('')}
</channel>
</rss>`;

  return new Response(feed, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}