import { useEffect, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { copyToClipboard } from '../../lib/clipboard';
import { SITE } from '../../lib/site';
import { Button } from '../ui/button';

type CopyState = 'idle' | 'copying' | 'copied' | 'failed';

const CopyEmailButton = ({ label }: { label?: string }) => {
  const [state, setState] = useState<CopyState>('idle');
  const copied = state === 'copied';

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setState('idle'), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    if (state === 'copying') return;
    setState('copying');
    const ok = await copyToClipboard(SITE.email);
    setState(ok ? 'copied' : 'failed');
  };

  return (
    <div className="flex w-full min-w-0 flex-col items-start gap-2 sm:w-auto">
      <Button asChild size="lg" className="email-fallback w-full">
        <a href={`mailto:${SITE.email}`}>
          <Mail aria-hidden="true" className="size-4" />
          <span>{label ?? SITE.email}</span>
        </a>
      </Button>
      <Button
        type="button"
        size="lg"
        onClick={handleCopy}
        aria-disabled={state === 'copying'}
        title={`Copy ${SITE.email}`}
        aria-label={!copied && label ? `${label} Copy email` : undefined}
        className="requires-js w-full cursor-pointer"
      >
        {copied ? (
          <Check aria-hidden="true" className="size-4" />
        ) : (
          <Copy aria-hidden="true" className="size-4" />
        )}
        <span>
          {copied ? `Copied ${SITE.email}` : (label ?? `Copy ${SITE.email}`)}
        </span>
      </Button>
      <span
        className={state === 'failed' ? 'max-w-xs text-sm' : 'sr-only'}
        role="status"
      >
        {copied && `Copied ${SITE.email} to clipboard`}
        {state === 'failed' && (
          <>
            Couldn't copy. Select the address or email{' '}
            <a className="select-all underline" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            .
          </>
        )}
      </span>
    </div>
  );
};

export default CopyEmailButton;
