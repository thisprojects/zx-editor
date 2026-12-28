// Reads the program listings back out of the example pages.
import { readFileSync } from 'fs';
import path from 'path';

export const examplePage = (name: string) =>
  readFileSync(path.join(__dirname, '../../public', `${name}_examples.html`), 'utf8');

export const listings = (name: string): string[] =>
  [...examplePage(name).matchAll(/<pre[^>]*>([\s\S]*?)<\/pre>/g)].map((m) =>
    m[1].replace(/<[^>]+>/g, '').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"')
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'));
