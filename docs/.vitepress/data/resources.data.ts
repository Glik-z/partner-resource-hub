import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineLoader } from 'vitepress';
import { CATEGORIES, LANGUAGES, scanContent } from '../../../scripts/content.mjs';

const docsDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export default defineLoader({
  watch: [
    '../../{solutions,demos,migration,tools}/**/*.md',
    '../../{solutions,demos,migration,tools}/**/files/**',
    '../../{solutions,demos,migration,tools}/**/images/**',
  ],
  load() {
    const { resources } = scanContent(docsDir);
    return { resources, categories: CATEGORIES, languages: LANGUAGES };
  },
});

declare const data: {
  resources: any[];
  categories: typeof CATEGORIES;
  languages: string[];
};
export { data };
