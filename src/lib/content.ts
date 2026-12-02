// Shared helpers that read the editable YAML files and image folders.
// Kendra never needs to edit this file.
import { readFileSync } from 'fs';
import { parse } from 'yaml';
import type { ImageMetadata } from 'astro';
import { getImage } from './images';

export const load = (name: string): any =>
  parse(readFileSync(`src/data/${name}.yaml`, 'utf-8'));

export const site = () => load('site');
export const services = () => load('services');
export const clients = (): any[] => load('clients').clients ?? [];
export const testimonials = (): any[] => load('testimonials').testimonials ?? [];

/** Turn **bold** markers into <b> tags (text is our own YAML, so it's safe). */
export const boldify = (s: string = '') =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/\*\*\s*(.+?)\s*\*\*/g, '<b>$1</b>');

export const SERVICE_NAMES: Record<string, string> = {
  FS: 'Full Service Coordination',
  PE: 'Pre-Event Coordination',
  OS: 'On-Site',
  VC: 'Virtual Consultation',
};

// ---------- Clients ----------
/** Display name of a client. The admin stores names as { name, slug }. */
export const clientName = (c: any): string => (typeof c?.name === 'object' ? c.name?.name : c?.name) ?? '';

// ---------- Logos ----------
/**
 * Logos listed in clients.yaml (in that order), each sized so they look
 * roughly equal in visual weight: same area, capped width/height.
 */
export function logoWall() {
  const AREA = 4600, MAX_W = 150, MAX_H = 62;
  return clients()
    .map((c) => ({ name: clientName(c), img: getImage(c.logo) }))
    .filter((c): c is { name: string; img: ImageMetadata } => !!c.img)
    .map(({ name, img }) => {
      const ratio = img.width / img.height;
      let w = Math.sqrt(AREA * ratio);
      let h = w / ratio;
      if (w > MAX_W) { w = MAX_W; h = w / ratio; }
      if (h > MAX_H) { h = MAX_H; w = h * ratio; }
      return { name, src: img, w: Math.round(w), h: Math.round(h) };
    });
}

// ---------- Work photos ----------
/**
 * The gallery photos listed in work.yaml (projects), in that order, with
 * caption, client, sector and service. Photos are added, reordered and
 * deleted in the site admin; each one lives in its own folder under
 * src/assets/images/work/projects/.
 */
export function workPhotos() {
  const cl = new Map(clients().map((c) => [String(c.code).toUpperCase(), c]));
  const projects: any[] = load('work').projects ?? [];
  return projects
    .map((p) => {
      const src = getImage(p.image);
      if (!src) return null;
      const code = String(p.client ?? '').toUpperCase();
      const client = cl.get(code);
      const service = String(p.service ?? '').toUpperCase();
      return {
        file: String(p.image).split('/').pop()!,
        src,
        title: p.title || p.id?.name || '',
        client: client ? clientName(client) : code,
        sector: client?.sector ?? '',
        service: SERVICE_NAMES[service] ? service : '',
        serviceName: SERVICE_NAMES[service] ?? '',
      };
    })
    .filter((p): p is NonNullable<typeof p> => p !== null);
}

// ---------- Theme colours ----------
/** CSS that sets the colour variables from theme.yaml (edited in the admin). */
export function themeCss() {
  const t = load('theme') ?? {};
  const vars = Object.entries(t)
    .filter(([k, v]) => /^[a-z]+$/i.test(k) && /^#[0-9a-f]{3,8}$/i.test(String(v)))
    .map(([k, v]) => `--${k}:${v};`)
    .join('');
  return `:root{${vars}}`;
}
