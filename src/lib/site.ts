import { getCollection, type CollectionEntry } from 'astro:content';

export const SITE_TITLE = 'adr1';
export const MODULE = '0227 · CFGM SMX';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefixes an absolute site path ("/ra1/") with the deploy base. */
export const href = (path: string) => BASE + path;

// ---------- Learning outcomes (RA) ----------

export type RaPage = CollectionEntry<'ra'>;

/** The RAs already migrated to this web, in order. `id` is the content folder and the URL. */
export const RAS = [
  { id: 'ra1', n: 1, name: 'DHCP', summary: 'Repartir adreces IP', short: 'Servei DHCP', title: 'Instal·lació de serveis de configuració dinàmica (DHCP)' },
  { id: 'ra2', n: 2, name: 'DNS', summary: 'Resoldre noms', short: 'Servei DNS', title: 'Instal·lació de serveis de resolució de noms (DNS)' },
  { id: 'ra3', n: 3, name: 'FTP', summary: 'Transferir fitxers', short: 'Servei FTP', title: 'Instal·lació de serveis de transferència de fitxers' },
  { id: 'ra4', n: 4, name: 'Correu', summary: 'Enviar i rebre correu', short: 'Servei de correu', title: 'Gestió de servidors de correu electrònic' },
] as const;

export type Ra = (typeof RAS)[number];
export type RaId = Ra['id'];

export const getRa = (id: RaId) => RAS.find((ra) => ra.id === id)!;
export const raLabel = (ra: Ra) => `RA${ra.n} · ${ra.short}`;
export const raUrl = (ra: Ra) => href(`/${ra.id}/`);

export const SECTIONS = [
  { id: 'teoria', label: 'Teoria', one: 'Teoria', intro: 'Expliquen com funciona el servei, sense lligar-lo a cap producte.' },
  { id: 'guies', label: 'Guies', one: 'Guia', intro: 'El manual de cada producte: configuració pas a pas i comprovacions.' },
  { id: 'activitats', label: 'Activitats', one: 'Activitat', intro: 'Encàrrecs amb requisits i criteris de comprovació.' },
] as const;

// A page id is "ra2/teoria/t2-1-noms-i-resolucio": RA, section and file name.
export const raOf = (page: RaPage) => page.id.split('/')[0];
export const sectionOf = (page: RaPage) => page.id.split('/')[1];
/** "Guia: Kea" → "Kea", for lists that already say they are guides. */
export const shortTitle = (page: RaPage) => page.data.title.replace(/^Guia: /, '');
export const pageUrl = (page: RaPage) => href(`/${page.id}/`);

const sectionRank = (page: RaPage) => SECTIONS.findIndex((s) => s.id === sectionOf(page));
const refNumber = (page: RaPage) => Number(page.data.ref.split('.')[1]);

/** The pages of one RA in reading order: theory, guides, activities; each by its number. */
export async function getRaPages(ra: RaId) {
  const pages = await getCollection('ra', (page) => raOf(page) === ra && !page.data.draft);
  return pages.sort((a, b) => sectionRank(a) - sectionRank(b) || refNumber(a) - refNumber(b));
}
