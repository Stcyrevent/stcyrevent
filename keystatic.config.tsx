import { config, fields, singleton } from '@keystatic/core';
import { parse } from 'yaml';
import clientsYaml from './src/data/clients.yaml?raw';
import { color } from './src/keystatic/color-field';

// Locally (`npm run dev`) the admin edits files on disk. On the live site it
// signs in with GitHub and saves each change as a commit, which Vercel deploys.
// Set PUBLIC_KEYSTATIC_STORAGE=github to use GitHub mode locally (needed once,
// to create the GitHub App — see README).
const storage = import.meta.env.DEV && import.meta.env.PUBLIC_KEYSTATIC_STORAGE !== 'github'
  ? ({ kind: 'local' } as const)
  : ({ kind: 'github', repo: 'tarunraja1/stcyrevent' } as const);

const PHOTO_HELP =
  'JPG, PNG or WebP. iPhone HEIC photos will not show on the site — export as JPG first. Keep files under about 10 MB.';

const sitePhoto = (label: string, description = PHOTO_HELP) =>
  fields.image({
    label,
    description,
    directory: 'src/assets/images/site',
    publicPath: '/src/assets/images/site',
    validation: { isRequired: true },
  });

// Accent colours from the theme, used for services, stats and tiles.
const ACCENTS = [
  { label: 'Yellow', value: 'yellow' },
  { label: 'Lime', value: 'lime' },
  { label: 'Pink', value: 'pink' },
  { label: 'Sky', value: 'sky' },
];

const SERVICES = [
  { label: 'Full Service (FS)', value: 'FS' },
  { label: 'Pre-Event Support (PE)', value: 'PE' },
  { label: 'On-Site (OS)', value: 'OS' },
  { label: 'Virtual Consultation (VC)', value: 'VC' },
];

// Client picker for gallery photos, built from clients.yaml. A client added in
// "Clients & logos" shows up here after the site rebuilds (a minute or two).
const clientOptions = (() => {
  try {
    const list: any[] = parse(clientsYaml)?.clients ?? [];
    const opts = list
      .filter((c) => c?.code)
      .map((c) => ({
        label: `${typeof c.name === 'object' ? c.name?.name : c.name} (${c.code})`,
        value: String(c.code).toUpperCase(),
      }));
    if (opts.length) return opts;
  } catch {}
  return [{ label: 'Private client (PRIVATE)', value: 'PRIVATE' }];
})();

const list = (label: string, itemLabel = 'Item') =>
  fields.array(fields.text({ label: itemLabel }), {
    label,
    itemLabel: (p) => p.value || itemLabel,
  });

export default config({
  storage,
  ui: {
    brand: { name: 'St. Cyr Event Co.' },
    navigation: {
      Pages: ['site', 'services', 'faq', 'work', 'testimonials', 'clients'],
      Design: ['theme'],
    },
  },
  singletons: {
    // ---------------------------------------------------------------- site
    site: singleton({
      label: 'Home, contact & site-wide',
      path: 'src/data/site',
      format: { data: 'yaml' },
      schema: {
        name: fields.text({ label: 'Business name', validation: { isRequired: true } }),
        logo: fields.image({
          label: 'Site logo (top left)',
          description: 'PNG with a transparent background works best.',
          directory: 'public/images',
          publicPath: '/images/',
          validation: { isRequired: true },
        }),
        email: fields.text({ label: 'Contact email', validation: { isRequired: true } }),
        location: fields.text({ label: 'Location (footer)' }),
        footer_tagline: fields.text({ label: 'Footer tagline' }),
        cta_label: fields.text({ label: 'Main button label', description: 'Used on "Get in touch" buttons across the site.' }),
        socials: fields.array(
          fields.object({
            platform: fields.text({ label: 'Platform name' }),
            url: fields.url({ label: 'Link' }),
          }),
          { label: 'Social links', itemLabel: (p) => p.fields.platform.value || 'Social link' },
        ),
        nav: fields.array(
          fields.object({
            label: fields.text({ label: 'Label' }),
            href: fields.text({ label: 'Page path (e.g. /services)' }),
          }),
          { label: 'Menu links', itemLabel: (p) => p.fields.label.value || 'Link' },
        ),
        hero: fields.object(
          {
            headline: fields.text({ label: 'Headline' }),
            lead_in: fields.text({ label: 'Words before the rotating word', description: 'e.g. "handles your"' }),
            rotating_words: list('Rotating event words', 'Event word'),
            tagline: fields.text({ label: 'Tagline', multiline: true }),
            secondary_button: fields.text({ label: 'Second button label' }),
          },
          { label: 'Homepage hero' },
        ),
        logo_wall: fields.object(
          {
            heading: fields.text({ label: 'Heading' }),
            heading_soft: fields.text({ label: 'Heading, second line (grey)' }),
            feature_number: fields.integer({ label: 'Big number', validation: { isRequired: true } }),
            feature_label: fields.text({ label: 'Text under the number' }),
            feature_photo: sitePhoto('Photo beside the logos'),
          },
          { label: 'Logo wall (logos are edited in "Clients & logos")' },
        ),
        about: fields.object(
          {
            heading: fields.text({ label: 'Heading' }),
            intro: fields.text({ label: 'First paragraph (large)', multiline: true }),
            experience: fields.text({ label: 'Second paragraph', multiline: true }),
            story: fields.text({ label: 'Third paragraph', multiline: true }),
            headshot: sitePhoto('Headshot'),
          },
          { label: 'About section' },
        ),
        services_preview: fields.object(
          {
            heading: fields.text({ label: 'Heading' }),
            subheading: fields.text({ label: 'Subheading', multiline: true }),
          },
          { label: 'Homepage services preview' },
        ),
        process: fields.object(
          {
            heading: fields.text({ label: 'Heading' }),
            steps: fields.array(
              fields.object({
                title: fields.text({ label: 'Step title' }),
                text: fields.text({ label: 'Step text', multiline: true }),
              }),
              { label: 'Steps', itemLabel: (p) => p.fields.title.value || 'Step' },
            ),
          },
          { label: '"How we\'ll work together" steps' },
        ),
        testimonials_heading: fields.text({ label: 'Testimonials heading' }),
        testimonials_heading_soft: fields.text({ label: 'Testimonials heading, second line (grey)' }),
        closing: fields.object(
          {
            heading: fields.text({ label: 'Heading' }),
            text: fields.text({ label: 'Text', multiline: true }),
          },
          { label: 'Closing prompt (bottom of every page)' },
        ),
        contact: fields.object(
          {
            heading: fields.text({ label: 'Heading' }),
            intro: fields.text({ label: 'Intro', multiline: true }),
            formspree_url: fields.url({ label: 'Formspree form link', description: 'Where contact form messages are sent.' }),
            checklist: list('Checklist beside the form', 'Checklist item'),
            success: fields.text({ label: 'Message after sending' }),
          },
          { label: 'Get In Touch page' },
        ),
      },
    }),

    // ------------------------------------------------------------ services
    services: singleton({
      label: 'Services page',
      path: 'src/data/services',
      format: { data: 'yaml' },
      schema: {
        heading: fields.text({ label: 'Heading' }),
        intro: fields.text({ label: 'Intro', multiline: true }),
        services: fields.array(
          fields.object({
            code: fields.select({
              label: 'Service code',
              description: 'Links gallery photos tagged with this service.',
              options: SERVICES,
              defaultValue: 'FS',
            }),
            title: fields.text({ label: 'Short title', validation: { isRequired: true } }),
            full_title: fields.text({ label: 'Full title' }),
            color: fields.select({ label: 'Colour', options: ACCENTS, defaultValue: 'yellow' }),
            level: fields.integer({
              label: 'How hands-on (1–4)',
              description: 'Shown as a small meter.',
              validation: { min: 1, max: 4, isRequired: true },
              defaultValue: 1,
            }),
            client_voice: fields.text({ label: 'What the client says', multiline: true }),
            short: fields.text({ label: 'Short description (homepage)', multiline: true }),
            for: fields.text({ label: 'Who it is for', multiline: true }),
            outcome: fields.text({ label: 'Outcome', multiline: true }),
            items: list('Bullet points', 'Bullet point'),
          }),
          { label: 'Services', itemLabel: (p) => p.fields.title.value || 'Service' },
        ),
        addons: fields.object(
          {
            heading: fields.text({ label: 'Heading' }),
            heading_soft: fields.text({ label: 'Heading, second part (grey)' }),
            text: fields.text({ label: 'Text', multiline: true }),
            items: list('Add-on services', 'Add-on'),
          },
          { label: 'Add-on services' },
        ),
      },
    }),

    // ----------------------------------------------------------------- faq
    faq: singleton({
      label: 'Questions (Services page)',
      path: 'src/data/faq',
      format: { data: 'yaml' },
      schema: {
        heading: fields.text({ label: 'Heading' }),
        questions: fields.array(
          fields.object({
            q: fields.text({ label: 'Question' }),
            a: fields.text({ label: 'Answer', description: 'One or two short sentences.', multiline: true }),
          }),
          { label: 'Questions', itemLabel: (p) => p.fields.q.value || 'Question' },
        ),
      },
    }),

    // ---------------------------------------------------------------- work
    work: singleton({
      label: 'Work page & gallery',
      path: 'src/data/work',
      format: { data: 'yaml' },
      schema: {
        heading: fields.text({ label: 'Heading' }),
        intro: fields.text({ label: 'Intro', multiline: true }),
        stats: fields.array(
          fields.object({
            number: fields.integer({ label: 'Number', validation: { isRequired: true } }),
            label: fields.text({ label: 'Label' }),
            color: fields.select({ label: 'Colour', options: ACCENTS, defaultValue: 'yellow' }),
          }),
          { label: 'Stats', itemLabel: (p) => `${p.fields.number.value ?? ''} ${p.fields.label.value}`.trim() || 'Stat' },
        ),
        projects: fields.array(
          fields.object({
            id: fields.slug({
              name: {
                label: 'Photo name (only shown here in the admin)',
                description: 'Must be unique, e.g. "PBP Client Appreciation 8".',
                validation: { isRequired: true },
              },
            }),
            image: fields.image({
              label: 'Photo',
              description: PHOTO_HELP,
              directory: 'src/assets/images/work',
              publicPath: '/src/assets/images/work',
              validation: { isRequired: true },
            }),
            title: fields.text({ label: 'Caption', description: 'e.g. "Client Appreciation"', validation: { isRequired: true } }),
            client: fields.select({
              label: 'Client',
              description: 'Sets the Corporate / Nonprofit / Community filter.',
              options: clientOptions,
              defaultValue: clientOptions[0].value,
            }),
            service: fields.select({ label: 'Service', description: 'Sets the service filter.', options: SERVICES, defaultValue: 'FS' }),
          }),
          {
            label: 'Gallery photos',
            description: 'Drag to reorder. The site shows them in this order. Remove a photo to delete it.',
            slugField: 'id',
            itemLabel: (p) => `${p.fields.title.value || 'New photo'} — ${p.fields.id.value.name}`,
          },
        ),
      },
    }),

    // -------------------------------------------------------- testimonials
    testimonials: singleton({
      label: 'Testimonials',
      path: 'src/data/testimonials',
      format: { data: 'yaml' },
      schema: {
        testimonials: fields.array(
          fields.object({
            name: fields.text({ label: 'Name' }),
            title: fields.text({ label: 'Job title' }),
            company: fields.text({ label: 'Company' }),
            excerpt: fields.text({
              label: 'Short version (shown on the site)',
              description: 'One or two sentences. Wrap the key phrase in ** on both sides to make it bold, like **this part**.',
              multiline: true,
            }),
            quote: fields.text({ label: 'Full original quote (for reference)', multiline: true }),
          }),
          {
            label: 'Testimonials',
            description: 'Card colours rotate automatically.',
            itemLabel: (p) => `${p.fields.name.value || 'New testimonial'}, ${p.fields.company.value}`,
          },
        ),
      },
    }),

    // ------------------------------------------------------------- clients
    clients: singleton({
      label: 'Clients & logos',
      path: 'src/data/clients',
      format: { data: 'yaml' },
      schema: {
        clients: fields.array(
          fields.object({
            name: fields.slug({ name: { label: 'Client name', validation: { isRequired: true } } }),
            code: fields.text({
              label: 'Short code',
              description: 'Capital letters, e.g. PBP. Used to tag gallery photos — don\'t change it for existing clients.',
              validation: { isRequired: true },
            }),
            sector: fields.select({
              label: 'Sector',
              description: 'Becomes a filter on the Work page (Private is not shown as a filter).',
              options: [
                { label: 'Corporate', value: 'Corporate' },
                { label: 'Nonprofit', value: 'Nonprofit' },
                { label: 'Community', value: 'Community' },
                { label: 'Private', value: 'Private' },
              ],
              defaultValue: 'Corporate',
            }),
            logo: fields.image({
              label: 'Logo',
              description: 'PNG with a transparent background, cropped tight. Leave empty to hide from the logo wall.',
              directory: 'src/assets/images/logos',
              publicPath: '/src/assets/images/logos',
            }),
          }),
          {
            label: 'Clients',
            description: 'The homepage logo wall shows logos in this order. Drag to reorder.',
            slugField: 'name',
            itemLabel: (p) => `${p.fields.name.value.name || 'New client'} (${p.fields.code.value})`,
          },
        ),
      },
    }),

    // --------------------------------------------------------------- theme
    theme: singleton({
      label: 'Theme colours',
      path: 'src/data/theme',
      format: { data: 'yaml' },
      schema: {
        ink: color({ label: 'Ink', description: 'Text, buttons, icons' }),
        paper: color({ label: 'Paper', description: 'Page background' }),
        white: color({ label: 'White', description: 'Cards and surfaces on the page' }),
        muted: color({ label: 'Muted', description: 'Secondary text' }),
        line: color({ label: 'Line', description: 'Thin divider lines' }),
        yellow: color({ label: 'Yellow', description: '"How we\'ll work together", Full Service' }),
        lime: color({ label: 'Lime', description: 'Closing prompt, Pre-Event Support' }),
        pink: color({ label: 'Pink', description: 'On-Site' }),
        sky: color({ label: 'Sky', description: 'Virtual Consultation' }),
      },
    }),
  },
});
