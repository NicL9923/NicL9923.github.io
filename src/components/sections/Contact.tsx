import { Mail } from 'lucide-react';
import { SITE } from '../../lib/site';
import CopyEmailButton from '../controls/CopyEmailButton';
import { GitHubIcon, LinkedInIcon } from '../icons/BrandIcons';
import { Card, CardContent } from '../ui/card';

const Contact = () => (
  <section
    id="contact"
    aria-labelledby="contact-heading"
    className="scroll-mt-24"
  >
    <Card className="contact-card gap-0 overflow-hidden py-0">
      <div className="h-0.5 rainbow-border" aria-hidden="true" />
      <CardContent className="flex flex-col items-start justify-between gap-6 p-6 sm:p-8 md:flex-row md:items-center">
        <div className="max-w-xl">
          <p className="section-kicker">Let&apos;s build something useful</p>
          <h2
            id="contact-heading"
            className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Have a hard problem? Let&apos;s talk.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Especially where front-end craft, cloud platforms, and AI systems
            intersect.
          </p>
        </div>

        <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:items-end">
          <CopyEmailButton
            label={`Copy ${SITE.email}`}
            size="lg"
            className="w-full shrink-0 sm:w-auto"
          />
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-muted-foreground sm:justify-end">
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-1.5 rounded-md transition-colors hover:text-foreground"
            >
              <Mail aria-hidden="true" className="size-3.5" />
              Open in mail app
            </a>
            <a
              href={SITE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md transition-colors hover:text-foreground"
            >
              <GitHubIcon aria-hidden="true" className="size-3.5" />
              GitHub
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href={SITE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md transition-colors hover:text-foreground"
            >
              <LinkedInIcon aria-hidden="true" className="size-3.5" />
              LinkedIn
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </CardContent>
    </Card>
  </section>
);

export default Contact;
