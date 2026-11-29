import { Sparkles } from 'lucide-react';
import { SITE } from '../../lib/site';
import CopyEmailButton from '../controls/CopyEmailButton';
import {
  AzureIcon,
  CSharpIcon,
  DotNetIcon,
  GitHubIcon,
  LinkedInIcon,
  MicrosoftIcon,
  ReactIcon,
  TypeScriptIcon,
} from '../icons/BrandIcons';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

const toolkit = [
  { label: 'React', icon: ReactIcon },
  { label: 'TypeScript', icon: TypeScriptIcon },
  { label: 'C#', icon: CSharpIcon },
  { label: '.NET', icon: DotNetIcon },
  { label: 'Azure', icon: AzureIcon },
  { label: 'AI Agents', icon: Sparkles },
];

const Hero = () => (
  <section
    aria-labelledby="hero-heading"
    className="grid items-center gap-10 pt-4 pb-2 md:grid-cols-[1fr_230px] lg:gap-14 lg:pt-8"
  >
    <div className="flex min-w-0 flex-col items-start gap-6">
      <div>
        <p className="mb-3 font-mono text-sm font-semibold tracking-wide text-arc-cyan">
          Howdy, I&apos;m Nicolas.
        </p>
        <h1
          id="hero-heading"
          className="max-w-3xl text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl"
        >
          Front-end depth.{' '}
          <span className="hero-accent">
            <span className="whitespace-nowrap">End-to-end</span> execution.
          </span>
        </h1>
      </div>

      <div className="max-w-2xl space-y-3 text-lg leading-relaxed text-muted-foreground">
        <p>
          Software engineer with deep front-end expertise, broad execution
          range, and specialties in cloud products and AI orchestration.
        </p>
        <p className="text-base">
          I like hard product problems, curious teammates, and engineering
          systems that make the next problem easier.
        </p>
      </div>

      <ul className="flex flex-wrap gap-2" aria-label="Core toolkit">
        {toolkit.map(({ label, icon: Icon }) => (
          <li key={label}>
            <Badge
              variant="secondary"
              className="gap-1.5 border border-arc-cyan/20 bg-card/90 px-2.5 py-1 text-xs text-foreground"
            >
              <Icon aria-hidden="true" className="size-3.5 text-arc-cyan" />
              {label}
            </Badge>
          </li>
        ))}
      </ul>

      <div className="flex w-full min-w-0 flex-wrap gap-3 sm:w-auto">
        <CopyEmailButton
          label="Have a hard problem? Let's talk."
          size="lg"
          className="h-auto min-h-10 w-full whitespace-normal px-5 py-2.5 text-center sm:w-auto sm:px-6"
        />
        <Button
          asChild
          variant="outline"
          size="lg"
          className="min-w-0 flex-1 px-4 sm:flex-none sm:px-5"
        >
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nicolas Layne on GitHub"
          >
            <GitHubIcon aria-hidden="true" className="size-4" />
            GitHub
          </a>
        </Button>
        <Button
          asChild
          variant="outline"
          size="lg"
          className="min-w-0 flex-1 px-4 sm:flex-none sm:px-5"
        >
          <a
            href={SITE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nicolas Layne on LinkedIn"
          >
            <LinkedInIcon aria-hidden="true" className="size-4" />
            LinkedIn
          </a>
        </Button>
      </div>

      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <MicrosoftIcon
          aria-hidden="true"
          className="size-4 text-[#0078A3] dark:text-[#00BCF2]"
        />
        Senior Software Engineer at Microsoft
      </p>
    </div>

    <div className="relative order-first mx-auto md:order-last">
      <div
        aria-hidden="true"
        className="absolute -inset-1.5 rounded-full bg-linear-to-r from-arc-cyan via-arc-green to-arc-blue opacity-35 blur-sm dark:opacity-50"
      />
      <picture>
        <source
          type="image/avif"
          srcSet="/nicolas-layne-230.avif 230w, /nicolas-layne-460.avif 460w"
          sizes="(min-width: 640px) 230px, 180px"
        />
        <source
          type="image/webp"
          srcSet="/nicolas-layne-230.webp 230w, /nicolas-layne-460.webp 460w"
          sizes="(min-width: 640px) 230px, 180px"
        />
        <img
          className="relative h-[180px] w-[180px] rounded-full object-cover ring-2 ring-arc-cyan/30 sm:h-[230px] sm:w-[230px]"
          src="/nicolas-layne-460.jpg"
          width="230"
          height="230"
          fetchPriority="high"
          alt="Nicolas Layne"
        />
      </picture>
    </div>
  </section>
);

export default Hero;
