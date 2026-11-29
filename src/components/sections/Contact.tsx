import { Mail } from 'lucide-react';
import { SITE } from '../../lib/site';
import CopyEmailButton from '../controls/CopyEmailButton';
import { GitHubIcon, LinkedInIcon } from '../icons/BrandIcons';
import { Button } from '../ui/button';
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
          <h2
            id="contact-heading"
            className="text-2xl font-extrabold tracking-tight sm:text-3xl"
          >
            Have a hard problem? Let&apos;s talk.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Especially where front-end craft, cloud platforms, and AI systems
            intersect.
          </p>
        </div>

        <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center sm:gap-2">
          <CopyEmailButton
            label={`Copy ${SITE.email}`}
            size="lg"
            className="w-full sm:w-auto"
          />
          <div className="flex items-center gap-2">
            <Button
              asChild
              variant="outline"
              size="icon-lg"
              className="flex-1 bg-background/70 sm:flex-none"
            >
              <a
                href={`mailto:${SITE.email}`}
                title="Open in default mail app"
                aria-label="Open in default mail app"
              >
                <Mail
                  aria-hidden="true"
                  className="size-4"
                  strokeWidth={1.85}
                />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="icon-lg"
              className="flex-1 bg-background/70 sm:flex-none"
            >
              <a
                href={SITE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                aria-label="Nicolas Layne on GitHub"
              >
                <GitHubIcon aria-hidden="true" className="size-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="icon-lg"
              className="flex-1 bg-background/70 sm:flex-none"
            >
              <a
                href={SITE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                aria-label="Nicolas Layne on LinkedIn"
              >
                <LinkedInIcon aria-hidden="true" className="size-4" />
              </a>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  </section>
);

export default Contact;
