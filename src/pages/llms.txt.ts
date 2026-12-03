import site from '../data/site.json';
import { availableDomains, domainUrl, priceLabel } from '../lib/domains';

export function GET() {
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `Owner: ${site.owner}, ${site.ownerTitle}. Contact: ${site.email}. Broker service: ${site.url}/find-a-domain/`,
    '',
    '## Domains for sale',
    ...availableDomains.map((d) => `- [${d.name}](${site.url}${domainUrl(d)}): ${d.tagline} (${priceLabel(d)})`),
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
