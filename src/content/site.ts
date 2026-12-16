export const site = {
  name: 'StratoForge Cloud',
  legalName: 'III LLC dba StratoForge Cloud',
  url: 'https://stratoforge.cloud',
  phoneDisplay: '(866) 310-2884',
  phoneHref: 'tel:+18663102884',
  email: 'info@stratoforge.cloud',
  emailHref: 'mailto:info@stratoforge.cloud',
  chatHref: 'https://1522.3cx.cloud/callus/#StratoForgeSupport',
  linkedin: 'https://www.linkedin.com/company/stratoforge-cloud/',
  x: 'https://x.com/StratoForge',
  sisterName: 'StratoForge AI',
  sisterHref: 'https://www.stratoforge.ai',
  notesForm:
    'https://docs.google.com/forms/d/e/1FAIpQLSfBDm1P6b3n9kk3JSI9oI1F9mljbxLMcleIgHruw0hQVVZr1A/viewform',
} as const

export const posts = [
  {
    slug: 'network-assessment',
    legacyId: 'post-1',
    title: 'What arrives in a network security assessment',
    description:
      'The four pieces of the packet: a current-state diagram, findings, a remediation sequence, and a runbook.',
    date: 'December 16, 2026',
    eyebrow: 'Assessment',
  },
  {
    slug: 'vm-series-placement',
    legacyId: 'post-3',
    title: 'Where VM-Series sits in a VPC',
    description:
      'A placement sketch for Palo Alto VM-Series: public edge, app tier, data tier, and the route that makes the firewall the path.',
    date: 'December 16, 2026',
    eyebrow: 'Palo Alto',
  },
  {
    slug: 'migration-cutover',
    legacyId: 'post-2',
    title: 'The cutover list for an AWS or Azure move',
    description:
      'Identity, DNS, data path, firewall policy, and the people on the bridge, written down before cutover day.',
    date: 'December 16, 2026',
    eyebrow: 'Migration',
  },
] as const

export type PostSlug = (typeof posts)[number]['slug']

export function postBySlug(slug: string) {
  return posts.find((post) => post.slug === slug)
}
