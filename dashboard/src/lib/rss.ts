export interface Headline {
  title: string;
  description: string;
  source: string;
  pubDate: string;
  link: string;
}

export function parseRSS(xmlText: string, sourceName: string): Headline[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlText, 'text/xml');
  const items = Array.from(doc.querySelectorAll('item')).slice(0, 20);
  return items.map(item => ({
    title: item.querySelector('title')?.textContent?.trim() ?? '',
    description: (item.querySelector('description')?.textContent ?? '')
      .replace(/<[^>]*>/g, '').trim().slice(0, 220),
    source: sourceName,
    pubDate: item.querySelector('pubDate')?.textContent?.trim() ?? '',
    link: item.querySelector('link')?.textContent?.trim() ?? '',
  }));
}

export function truncate(text: string, max = 80): string {
  return text.length > max ? text.slice(0, max) + '…' : text;
}
