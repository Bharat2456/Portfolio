import { getCollection } from 'astro:content';
import { defaultLang, type Lang } from '../i18n/ui';
import { profile as en } from '../content/en/profile';
import { certifications as certsEn } from '../content/en/certifications';

// Later: import the Marathi or Hindi profile here and add it to this list.
export const profiles: Record<Lang, typeof en> = { en };

// English lives at /, other languages will live at /mr/ and /hi/.
export const localPath = (lang: Lang, path: string) => (lang === defaultLang ? path : `/${lang}${path}`);

// "en/vdoedits" -> "vdoedits"
export const slug = (entry: { id: string }) => entry.id.split('/').slice(1).join('/');

export const getProjects = async (lang: Lang) =>
  (await getCollection('projects', (e) => e.id.startsWith(`${lang}/`))).sort((a, b) => a.data.order - b.data.order);

// Certifications, oldest first (the order I received them).
const certLists = { en: certsEn };
export const getCertifications = (lang: Lang) => [...certLists[lang]].sort((a, b) => a.date.localeCompare(b.date));

export const formatDate = (date: Date, lang: Lang) =>
  date.toLocaleDateString(`${lang}-IN`, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
