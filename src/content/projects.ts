import type { ProjectEntry } from '../types/content'

const ecoHome: ProjectEntry = {
  title: 'Homecam: EcoHome',
  description:
    "EcoHome, Homecam's client and contract management platform, a native iOS app paired with a companion web dashboard for managing customer and job records.",
  image: '/images/projects/ecohome.png',
  liveUrl: 'https://www.ecohomereports.com/customers',
  tags: ['iOS', 'Web'],
}

const canvassingApp: ProjectEntry = {
  title: 'Canvassing App for Homecam',
  description:
    'A web dashboard for Homecam\'s canvassing team, mapping leads and tracking follow-ups, fully connected to GoHighLevel through n8n automations. Customer data shown has been redacted.',
  image: '/images/projects/canvassing-app-map.png',
  tags: ['Web', 'n8n', 'GoHighLevel'],
}

const heavenlyArt: ProjectEntry = {
  title: 'Heavenly Art: Shopify Store',
  description: 'E-commerce storefront built end-to-end on Shopify.',
  image: '/images/projects/shopify-store.png',
  liveUrl: 'https://heavenlyart.co/',
  tags: ['Shopify', 'Liquid'],
}

const regaladoGroup: ProjectEntry = {
  title: 'Regalado Group',
  description: 'Real estate listings website built on Joomla for Regalado Group.',
  image: '/images/projects/regalado-group.png',
  tags: ['Joomla', 'PHP'],
  liveUrl: 'https://regaladogroup.net/',
}

const teleVault: ProjectEntry = {
  title: 'TeleVault',
  description:
    'A Flutter photo gallery and file manager that uses your own Telegram Saved Messages as the cloud. Custom MTProto client with native AES-IGE/CTR and SHA-256 over FFI (about 380x faster than pure Dart on the phone), heavy work in Dart isolates, ThumbHash previews, a JSON index stored in Telegram, and Google Photos-style background backup. Open source, v0.9.0 beta for Android (also builds for Windows).',
  image: '/images/projects/televault.png',
  githubUrl: 'https://github.com/masu-code/tele-vault',
  liveUrl: 'https://masu-code.github.io/tele-vault/',
  tags: ['Flutter', 'Dart', 'MTProto', 'FFI'],
  orientation: 'portrait',
}

export const featuredProjects: ProjectEntry[] = [ecoHome, canvassingApp, heavenlyArt, regaladoGroup, teleVault]

export const projects: ProjectEntry[] = [
  ecoHome,
  canvassingApp,
  heavenlyArt,
  regaladoGroup,
  teleVault,
]
