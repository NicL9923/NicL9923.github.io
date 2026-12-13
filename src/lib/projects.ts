import { SITE } from './site';

export const filterOptions = [
  { id: 'all', label: 'All work' },
  { id: 'frontend', label: 'Front-end depth' },
  { id: 'cloud', label: 'End-to-end & cloud' },
  { id: 'ai', label: 'AI systems' },
] as const;
export type FocusArea = (typeof filterOptions)[number]['id'];

// Full class names so Tailwind generates them; each maps to a theme token.
export const accentBar = {
  cyan: 'bg-arc-cyan',
  green: 'bg-arc-green',
  red: 'bg-arc-red',
  yellow: 'bg-arc-yellow',
} as const;

interface CaseStudy {
  id: string;
  name: string;
  status?: 'Current' | 'Public preview';
  scope: string;
  areas: Array<Exclude<FocusArea, 'all'>>;
  challenge: string;
  built: string;
  outcome: string;
  uxNotes: string;
  accent: keyof typeof accentBar;
  link?: { href: string; label: string };
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'app-service-revamp',
    name: 'Azure App Service UX revamp',
    status: 'Current',
    scope: 'Core UX contributor · Azure Portal',
    areas: ['frontend', 'ai'],
    challenge:
      'Modernizing Azure App Service—and challenging legacy Azure portal conventions—with a refreshed, developer-led design built from the perspective of engineers who live in these tools.',
    built:
      'Core contributor across navigation, global search, and a cross-view toolbelt for multitasking (such as keeping Log Stream handy across views), with deep ownership of the completely rethought Deployments experience. Paired with agent-driven engineering, continuously shipping performance, design polish, and previously hard-to-fund UX features like an in-portal file browser/editor replacing Kudu.',
    outcome:
      'Actively earning strong customer feedback for faster navigation, cleaner information hierarchy, and a noticeably more modern portal workflow.',
    uxNotes:
      'Redesigned Deployments from first principles to reduce blade hopping; paired the cross-view toolbelt with fast global search so debugging logs never forces you to lose context.',
    accent: 'cyan',
  },
  {
    id: 'app-service-builder',
    name: 'Azure App Service Builder',
    status: 'Public preview',
    scope: 'Web UX · TUI · GitHub Auth',
    areas: ['cloud', 'frontend'],
    challenge:
      'Creating an app-focused cloud deployment platform on Azure that takes developers smoothly from source code to a running app across browser and terminal.',
    built:
      'Built much of the web UX—including a major hand in the deployment experience with live site preview—an interactive terminal UI, and full-stack work spanning GitHub authentication and environment-variable management.',
    outcome:
      'Developers can sign in with GitHub, deploy an app, and preview the live site from one workflow.',
    uxNotes:
      'Designed tight feedback loops around deployment and live site preview while keeping browser and terminal workflows feeling like one unified product.',
    accent: 'green',
    link: {
      href: SITE.appServiceBuilderDocsUrl,
      label: 'Read the Azure App Service Builder overview',
    },
  },
  {
    id: 'sre-agent',
    name: 'Azure SRE Agent',
    scope: 'Product UX · Pre-preview',
    areas: ['ai', 'frontend'],
    challenge:
      'Shaping an AI product for site reliability engineering from before private preview—turning complex autonomous capabilities into surfaces operators can inspect and steer.',
    built:
      'Led core UX surfaces: streaming chat with inline custom components, an agent skills editor with a built-in file browser/editor, connectors, incident metrics, Agent Spaces, and a custom multi-tenant Entra/MSAL portal—plus targeted backend fixes.',
    outcome:
      'Gave operators transparent, navigable product workflows to configure skills, monitor incidents, and work alongside streaming AI agents.',
    uxNotes:
      'Combined streaming prose with structured inline custom components without layout jitter, and made agent skills directly inspectable via a familiar file-tree and editor UX.',
    accent: 'red',
    link: {
      href: SITE.sreAgentDocsUrl,
      label: 'Read the Azure SRE Agent overview',
    },
  },
  {
    id: 'logic-apps-data-mapper',
    name: 'Azure Logic Apps Data Mapper',
    scope: 'Visual Canvas · React Flow · VS Code',
    areas: ['frontend'],
    challenge:
      'A visual, web-based schema transformation tool with dense, intricate mapping interactions that had to work seamlessly in both the browser and VS Code.',
    built:
      'Worked on complex mapping and state management, custom React Flow layouting, reusable nested-tree components, standalone app maintenance, and bootstrapping the VS Code extension wrapper.',
    outcome:
      'Established reusable front-end foundations for a dense visual workflow shared cleanly across standalone and editor-hosted experiences.',
    uxNotes:
      'Kept deeply nested schema trees and custom React Flow graphs navigable and legible inside constrained VS Code webviews as well as full-screen browser tabs.',
    accent: 'yellow',
    link: {
      href: SITE.logicAppsCommitsUrl,
      label: 'Browse my open-source Logic Apps UX commits',
    },
  },
];

interface IndependentProject {
  id: string;
  name: string;
  badge: string;
  aliases: string;
  summary: string;
  href: string;
  linkLabel: string;
  areas: Array<Exclude<FocusArea, 'all'>>;
}

export const independentProjects: IndependentProject[] = [
  {
    id: 'wildbots',
    name: 'WildBots (agent-interface)',
    badge: 'Open Source',
    aliases: 'agent interface mcp oss repo',
    summary:
      'Self-hosted web and native iOS client plus multi-harness runtime (ACP, Codex, Claude Code) for personal and household AI assistants—with SQLite memory, skills, routines, custom MCP servers, and an encrypted login vault.',
    href: SITE.wildBotsUrl,
    linkLabel: 'Explore agent-interface on GitHub',
    areas: ['ai', 'cloud', 'frontend'],
  },
  {
    id: 'steadlog',
    name: 'SteadLog',
    badge: 'Web & Mobile',
    aliases: 'home maintenance app',
    summary:
      'An all-in-one home maintenance logbook replacing fragmented spreadsheets and notes—tracking home systems, vehicles, appliances, service providers, receipts, and recurring upkeep across web and mobile.',
    href: SITE.steadLogUrl,
    linkLabel: 'Visit steadloghome.com',
    areas: ['cloud'],
  },
];

export const projectId = (project: CaseStudy | IndependentProject) =>
  ('challenge' in project ? 'project-' : 'independent-') + project.id;

export const projectCommands = [...caseStudies, ...independentProjects].map(
  (project) => ({
    id: project.id,
    name: project.name,
    hash: '#' + projectId(project),
    keywords: [
      project.id.replace(/-/g, ' '),
      ...project.areas,
      'aliases' in project ? project.aliases : project.scope,
    ].join(' '),
  })
);
