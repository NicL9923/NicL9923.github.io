import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import {
  accentBar,
  caseStudies,
  independentProjects,
  filterOptions,
  projectId,
  projectCommands,
  type FocusArea,
} from '../../lib/projects';
import { cn } from '../../lib/utils';

const SelectedWork = () => {
  const [focus, setFocus] = useState<FocusArea>('all');

  useEffect(() => {
    // Back, Forward and command jumps can target a card the filter unmounted.
    const revealProject = () => {
      const hash = window.location.hash;
      if (
        !projectCommands.some((item) => item.hash === hash) ||
        document.getElementById(hash.slice(1))
      )
        return;
      flushSync(() => setFocus('all'));
      const heading = document.getElementById(hash.slice(1));
      heading?.focus({ preventScroll: true });
      heading?.scrollIntoView();
    };
    window.addEventListener('hashchange', revealProject);
    return () => window.removeEventListener('hashchange', revealProject);
  }, []);

  const filterWork = (id: FocusArea) => {
    if (projectCommands.some((item) => item.hash === window.location.hash)) {
      window.history.replaceState(null, '', '#work');
    }
    setFocus(id);
  };

  const visibleCaseStudies =
    focus === 'all'
      ? caseStudies
      : caseStudies.filter((item) => item.areas.includes(focus));

  const visibleIndependent =
    focus === 'all'
      ? independentProjects
      : independentProjects.filter((item) => item.areas.includes(focus));

  return (
    <section
      id="work"
      tabIndex={-1}
      aria-labelledby="work-heading"
      className="scroll-mt-24"
    >
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <h2 id="work-heading" className="section-heading">
            Selected work
          </h2>
          <p className="mt-2.5 text-muted-foreground">
            Azure product UX, end-to-end cloud tooling, and independent software
            shipped in the wild.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter selected work by focus"
          className="requires-js flex flex-wrap gap-1.5 lg:justify-end"
        >
          {filterOptions.map(({ id, label }) => {
            const active = focus === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => filterWork(id)}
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
            aria-labelledby={projectId(project)}
            className="case-study group flex flex-col"
          >
            <div
              aria-hidden="true"
              className={cn(
                'absolute inset-y-0 left-0 w-1 transition-[width] duration-200 group-hover:w-1.5',
                accentBar[project.accent]
              )}
            />
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3
                  id={projectId(project)}
                  tabIndex={-1}
                  className="scroll-mt-28 text-xl font-bold tracking-tight text-balance"
                >
                  {project.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  {project.scope}
                </p>
              </div>
              {project.status ? (
                <span className="max-w-full rounded-full text-center border border-arc-cyan/25 bg-arc-cyan/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-arc-cyan">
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
          <h3 className="mb-5 text-xl font-bold tracking-tight">
            Independent &amp; open source
          </h3>

          <div className="grid gap-5 md:grid-cols-2">
            {visibleIndependent.map((project) => (
              <article
                key={project.id}
                aria-labelledby={projectId(project)}
                className="flex min-w-0 flex-col rounded-xl border border-arc-cyan/15 bg-card p-6 max-[20rem]:p-3 transition-colors hover:border-arc-cyan/35"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h4
                    id={projectId(project)}
                    tabIndex={-1}
                    className="scroll-mt-28 text-lg font-bold tracking-tight"
                  >
                    {project.name}
                  </h4>
                  <span className="max-w-full rounded-full text-center border border-arc-cyan/25 bg-arc-cyan/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-arc-cyan">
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

      {focus === 'all' && (
        <div className="mt-8 border-t border-arc-cyan/15 pt-8">
          <div className="grid gap-6 lg:grid-cols-[0.75fr_1fr_1fr]">
            <div>
              <h3 className="text-xl font-bold tracking-tight">
                Earlier Azure work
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
                integration, helped develop the team&apos;s Playwright
                end-to-end testing framework, and treated documentation as part
                of the product engineering work.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SelectedWork;
