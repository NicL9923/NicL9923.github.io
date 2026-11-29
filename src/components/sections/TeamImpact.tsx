import { Activity, BookOpen, Workflow } from 'lucide-react';

const pillars = [
  {
    title: 'Agent-driven engineering harness',
    description:
      'As a core contributor, I help build our team’s agentic workflow system—covering automated PR review, issue triage, Playwright testing and screenshot verification, nightly refactors, and continuous test-case improvement.',
    icon: Workflow,
  },
  {
    title: 'AI-enabled on-call operations',
    description:
      'I set up and continually refine our team’s Azure SRE Agent for the on-call loop. Connecting telemetry, docs, code, email, and Teams context materially improves servicing speed and on-call quality of life.',
    icon: Activity,
  },
  {
    title: 'Docs and DevEx that compound velocity',
    description:
      'I treat documentation and developer experience as core engineering work: capture hard-won context, smooth the repeated paths, and give every engineer on the team higher confidence to ship.',
    icon: BookOpen,
  },
];

const TeamImpact = () => (
  <section
    id="multiplier"
    aria-labelledby="multiplier-heading"
    className="scroll-mt-24"
  >
    <div className="mb-10 max-w-3xl">
      <p className="section-kicker">Team multiplier</p>
      <h2 id="multiplier-heading" className="section-heading">
        The best systems raise the team&apos;s ceiling.
      </h2>
      <p className="mt-3 text-muted-foreground">
        Product delivery matters. So do the tools, operational loops, and shared
        context that let a team keep delivering.
      </p>
    </div>

    <div className="grid gap-5 md:grid-cols-3">
      {pillars.map(({ title, description, icon: Icon }) => (
        <article key={title} className="multiplier-card">
          <div className="mb-4 inline-flex size-9 items-center justify-center rounded-lg border border-arc-cyan/20 bg-arc-cyan/10 text-arc-cyan">
            <Icon aria-hidden="true" className="size-4.5" strokeWidth={1.75} />
          </div>
          <h3>{title}</h3>
          <p>{description}</p>
        </article>
      ))}
    </div>
  </section>
);

export default TeamImpact;
