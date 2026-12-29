import { site } from '../content/site'

export const routeMeta: Record<string, { title: string; description: string; index?: boolean }> = {
  '/': {
    title: 'StratoForge Cloud — AWS, Azure, and Palo Alto networks',
    description:
      'StratoForge Cloud is the infrastructure practice of III LLC. We design and build AWS, Azure, and Palo Alto networks, and hand over the diagram, the findings, and the runbook.',
  },
  '/blog': {
    title: 'Notes — StratoForge Cloud',
    description:
      'Field notes on cloud network assessments, Palo Alto VM-Series placement, and migration cutovers.',
  },
  '/blog/network-assessment': {
    title: 'What arrives in a network security assessment — StratoForge Cloud',
    description:
      'The four pieces of a StratoForge Cloud network security assessment: diagram, findings, remediation sequence, and runbook.',
  },
  '/blog/vm-series-placement': {
    title: 'Where VM-Series sits in a VPC — StratoForge Cloud',
    description:
      'How Palo Alto VM-Series is placed between a public edge, an application tier, and a data tier in an AWS VPC.',
  },
  '/blog/migration-cutover': {
    title: 'The cutover list for an AWS or Azure move — StratoForge Cloud',
    description:
      'A cutover list covering identity, DNS, the data path, firewall policy, rollback, and the people on the bridge.',
  },
  '/privacy': {
    title: 'Privacy Policy — StratoForge Cloud',
    description: 'How III LLC, doing business as StratoForge Cloud, handles personal information.',
  },
  '/terms': {
    title: 'Terms of Service — StratoForge Cloud',
    description: 'Terms of service for the StratoForge Cloud website and consulting services, operated by III LLC.',
  },
}

const notFound = {
  title: 'Page not found — StratoForge Cloud',
  description: 'That address is not on the StratoForge Cloud site.',
  index: false,
}

function setMeta(selector: string, attr: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector)
  if (!el) {
    el = document.createElement(selector.startsWith('link') ? 'link' : 'meta') as HTMLMetaElement
    const match = selector.match(/\[(name|property|rel)="([^"]+)"\]/)
    if (match) el.setAttribute(match[1], match[2])
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

export function applyRouteMeta(pathname: string) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const meta = routeMeta[path] ?? notFound
  const canonical = `${site.url}${path === '/' ? '/' : path}`
  document.title = meta.title
  setMeta('meta[name="description"]', 'content', meta.description)
  setMeta('meta[property="og:title"]', 'content', meta.title)
  setMeta('meta[property="og:description"]', 'content', meta.description)
  setMeta('meta[property="og:url"]', 'content', canonical)
  setMeta('meta[name="twitter:title"]', 'content', meta.title)
  setMeta('meta[name="twitter:description"]', 'content', meta.description)
  setMeta('link[rel="canonical"]', 'href', canonical)
  setMeta('meta[name="robots"]', 'content', meta.index === false ? 'noindex, follow' : 'index, follow')
}
