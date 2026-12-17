import { getCollection } from 'astro:content';
import { defaultLang, type Lang } from '../i18n/ui';
import { profile as en } from '../content/en/profile';

// Later: import the Marathi or Hindi profile here and add it to this list.
export const profiles: Record<Lang, typeof en> = { en };

// English lives at /, other languages will live at /mr/ and /hi/.
export const localPath = (lang: Lang, path: string) => (lang === defaultLang ? path : `/${lang}${path}`);

// "en/product-one" -> "product-one"
export const slug = (entry: { id: string }) => entry.id.split('/').slice(1).join('/');

export const getProjects = async (lang: Lang) =>
  (await getCollection('projects', (e) => e.id.startsWith(`${lang}/`))).sort((a, b) => a.data.order - b.data.order);

export const getPosts = async (lang: Lang) =>
  (await getCollection('posts', (e) => e.id.startsWith(`${lang}/`))).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

export const formatDate = (date: Date, lang: Lang) =>
  date.toLocaleDateString(`${lang}-IN`, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
