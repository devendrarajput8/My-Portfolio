import { NextResponse } from "next/server";

export async function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://devendrakumar.dev";

  const robots = `# Robots.txt for Devendra Kumar Portfolio
User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml

# Disallow private/admin paths
Disallow: /api/
Disallow: /_next/
Disallow: /private/
Disallow: /*.json$

# Crawl-delay for respectful crawling
Crawl-delay: 10

# Host
Host: ${siteUrl.replace("https://", "")}
`;

  return new NextResponse(robots, {
    headers: {
      "Content-Type": "text/plain",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}