import { ArrowUpRight } from 'lucide-react';
import { SITE } from '../lib/site';

const SiteFooter = () => (
  <footer className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div className="flex flex-col gap-4 border-t border-arc-cyan/15 py-8 text-sm text-muted-foreground">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p>Designed and built by Nicolas Layne.</p>
        <p>Curiosity, craft, and just enough cowboy energy. 🤠</p>
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
        <span>Prerendered static HTML</span>
        <span aria-hidden="true">·</span>
        <span>WCAG 2.2 AA &amp; pixel-contrast tested</span>
        <span aria-hidden="true">·</span>
        <span>Zero-FOUC theme</span>
        <span aria-hidden="true">·</span>
        <a
          href={SITE.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-foreground underline-offset-4 transition-colors hover:text-arc-cyan hover:underline"
        >
          View source
          <ArrowUpRight aria-hidden="true" className="size-3" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  </footer>
);

export default SiteFooter;
