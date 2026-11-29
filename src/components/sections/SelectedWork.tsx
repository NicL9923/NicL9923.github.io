import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { SITE } from '../../lib/site';
import { cn } from '../../lib/utils';

type FocusArea = 'all' | 'frontend' | 'cloud' | 'ai';

const filterOptions: Array<{ id: FocusArea; label: string }> = [
  { id: 'all', label: 'All work' },
  { id: 'frontend', label: 'Front-end depth' },
  { id: 'cloud', label: 'End-to-end & cloud' },
  { id: 'ai', label: 'AI systems' },
];

// Full class names so Tailwind generates them; each maps to a theme token.
const accentBar = {
  cyan: 'bg-arc-cyan',
  green: 'bg-arc-green',
  red: 'bg-arc-red',
  yellow: 'bg-arc-yellow',
} as const;

interface CaseStudy {
  id: string;
  name: string;
  status?: 'Current' | 'GA';
  scope: string;
  areas: Array<Exclude<FocusArea, 'all'>>;
  challenge: string;
  built: string;
  outcome: string;
  uxNotes: string;
  accent: keyof typeof accentBar;
  link?: { href: string; label: string };
}

const caseStudies: CaseStudy[] = [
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
    status: 'GA',
    scope: 'Web UX · TUI · GitHub Auth',
    areas: ['cloud', 'frontend'],
    challenge:
      'Creating an app-focused cloud deployment platform on Azure that takes developers smoothly from source code to a running app across browser and terminal.',
    built:
      'Built much of the web UX—including a major hand in the deployment experience with live site preview—an interactive terminal UI, and full-stack work spanning GitHub authentication and environment-variable management.',
    outcome:
      'Shipped to general availability as a cohesive developer workflow uniting browser UX, interactive TUI, and backend foundations.',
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
  summary: string;
  href: string;
  linkLabel: string;
  areas: Array<Exclude<FocusArea, 'all'>>;
}

const independentProjects: IndependentProject[] = [
  {
    id: 'wildbots',
    name: 'WildBots (agent-interface)',
    badge: 'Open Source',
    summary:
      'Self-hosted web and native iOS client plus multi-harness runtime (ACP, Codex, Claude Code) for personal and household AI assistants—with SQLite memory, skills, routines, custom MCP servers, and an encrypted login vault.',
    href: SITE.wildBotsUrl,
    linkLabel: 'Explore agent-interface on GitHub',
    areas: ['ai', 'cloud', 'frontend'],
  },
  {
    id: 'steadlog',
    name: 'SteadLog',
    badge: 'Web & Android',
    summary:
      'An all-in-one home maintenance logbook replacing fragmented spreadsheets and notes—tracking home systems, vehicles, appliances, service providers, receipts, and recurring upkeep across web and mobile.',
    href: SITE.steadLogUrl,
    linkLabel: 'Visit steadloghome.com',
    areas: ['cloud', 'frontend'],
  },
];

const SelectedWork = () => {
  const [focus, setFocus] = useState<FocusArea>('all');

  const visibleCaseStudies =
    focus === 'all'
      ? caseStudies
      : caseStudies.filter((item) => item.areas.includes(focus));

  const visibleIndependent =
    focus === 'all'
      ? independentProjects
      : independentProjects.filter((item) => item.areas.includes(focus));

  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-24">
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="section-kicker">Selected work</p>
          <h2 id="work-heading" className="section-heading">
            Product evidence, not a project inventory.
          </h2>
          <p className="mt-3 text-muted-foreground">
            Azure product UX, end-to-end cloud tooling, and independent software
            shipped in the wild.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter selected work by focus"
          className="flex shrink-0 flex-wrap gap-1.5 lg:flex-nowrap"
        >
          {filterOptions.map(({ id, label }) => {
            const active = focus === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => setFocus(id)}
                className={cn(
                  'cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors',
                  active
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-muted-foreground hover:border-arc-cyan/40 hover:text-foreground'
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {visibleCaseStudies.map((project) => (
          <article
            key={project.id}
            aria-labelledby={`project-${project.id}`}
            className="case-study group flex flex-col"
          >
            <div
              aria-hidden="true"
              className={cn(
                'absolute inset-y-0 left-0 w-1 transition-[width] duration-200 group-hover:w-1.5',
                accentBar[project.accent]
              )}
            />
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id={`project-${project.id}`}
                  className="text-xl font-bold tracking-tight text-balance"
                >
                  {project.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  {project.scope}
                </p>
              </div>
              {project.status ? (
                <span className="shrink-0 rounded-full border border-arc-cyan/25 bg-arc-cyan/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-arc-cyan">
                  {project.status}
                </span>
              ) : null}
            </div>

            <dl className="mt-6 grid gap-4">
              <div>
                <dt>Challenge</dt>
                <dd>{project.challenge}</dd>
              </div>
              <div>
                <dt>What I built</dt>
                <dd>{project.built}</dd>
              </div>
              <div>
                <dt>Outcome</dt>
                <dd>{project.outcome}</dd>
              </div>
            </dl>

            <div className="mt-auto pt-5">
              <details className="ux-notes group/notes rounded-lg border border-border/80 bg-secondary/40 px-3.5 py-2.5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-xs font-semibold text-foreground select-none [&::-webkit-details-marker]:hidden">
                  <span>UX craft notes</span>
                  <ChevronDown
                    aria-hidden="true"
                    className="size-3.5 text-arc-cyan transition-transform duration-150 group-open/notes:rotate-180"
                    strokeWidth={2.2}
                  />
                </summary>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {project.uxNotes}
                </p>
              </details>

              {project.link ? (
                <div className="pt-4">
                  <a
                    href={project.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-arc-cyan underline-offset-4 hover:underline"
                  >
                    {project.link.label}
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      {visibleIndependent.length > 0 ? (
        <div className="mt-8 border-t border-arc-cyan/15 pt-8">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <div>
              <p className="section-kicker">Independent &amp; open source</p>
              <h3 className="mt-1.5 text-xl font-bold tracking-tight">
                Software I build outside the day job
              </h3>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {visibleIndependent.map((project) => (
              <article
                key={project.id}
                aria-labelledby={`independent-${project.id}`}
                className="flex flex-col rounded-xl border border-arc-cyan/15 bg-card p-6 transition-colors hover:border-arc-cyan/35"
              >
                <div className="flex items-start justify-between gap-3">
                  <h4
                    id={`independent-${project.id}`}
                    className="text-lg font-bold tracking-tight"
                  >
                    {project.name}
                  </h4>
                  <span className="shrink-0 rounded-full border border-arc-cyan/25 bg-arc-cyan/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-arc-cyan">
                    {project.badge}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>
                <div className="mt-auto pt-4">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-arc-cyan underline-offset-4 hover:underline"
                  >
                    {project.linkLabel}
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mt-8 border-t border-arc-cyan/15 pt-8">
        <div className="grid gap-6 lg:grid-cols-[0.75fr_1fr_1fr]">
          <div>
            <p className="section-kicker">Earlier Azure work</p>
            <h3 className="mt-1.5 text-xl font-bold tracking-tight">
              Platform UX across product generations
            </h3>
          </div>
          <div>
            <h4 className="font-bold">Azure Container Apps UX</h4>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Helped build the portal UX through its initial years, including
              major work on Revision management, Containers, and Log stream.
              Shared functionality across resource types such as Jobs and
              Session Pools, with extensive experimentation and flighting.
            </p>
          </div>
          <div>
            <h4 className="font-bold">Earlier App Service UX</h4>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Built networking experiences including the overview and VNet
              integration, helped develop the team&apos;s Playwright end-to-end
              testing framework, and treated documentation as part of the
              product engineering work.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;
