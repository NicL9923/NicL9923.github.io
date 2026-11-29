import { Bot, Cloud, Layers } from 'lucide-react';

const capabilities = [
  {
    index: '01',
    title: 'Front-end engineering depth',
    description:
      'Complex React systems, interaction architecture, state management, accessibility, and the craft details that make ambitious interfaces feel effortless.',
    icon: Layers,
  },
  {
    index: '02',
    title: 'End-to-end cloud execution',
    description:
      'Moving across browser UX, terminal workflows, authentication, APIs, and Azure delivery whenever solving the user problem spans the stack.',
    icon: Cloud,
  },
  {
    index: '03',
    title: 'AI agent orchestration',
    description:
      'Product interfaces and engineering harnesses that connect models to tools, context, verification loops, and the humans who need to trust them.',
    icon: Bot,
  },
];

const Capabilities = () => (
  <section
    id="capabilities"
    aria-labelledby="capabilities-heading"
    className="scroll-mt-24"
  >
    <div className="mb-10 max-w-2xl">
      <p className="section-kicker">How I work</p>
      <h2 id="capabilities-heading" className="section-heading">
        Depth where it matters. Range where it helps.
      </h2>
    </div>

    <div className="grid gap-8 md:grid-cols-3 md:gap-10">
      {capabilities.map(({ index, title, description, icon: Icon }) => (
        <div
          key={title}
          className="border-t border-arc-cyan/25 pt-6 transition-colors hover:border-arc-cyan/50"
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-xs font-bold tracking-[0.14em] text-arc-cyan tabular-nums">
              {index}
            </span>
            <Icon
              aria-hidden="true"
              className="size-4.5 text-arc-cyan"
              strokeWidth={1.75}
            />
          </div>
          <h3 className="text-lg font-bold tracking-tight">{title}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
      ))}
    </div>
  </section>
);

export default Capabilities;
