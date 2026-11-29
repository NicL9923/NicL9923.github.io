import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { copyToClipboard } from '../../lib/clipboard';
import { SITE } from '../../lib/site';
import { cn } from '../../lib/utils';
import { Button } from '../ui/button';

interface CopyEmailButtonProps {
  label: string;
  className?: string;
  size?: 'default' | 'lg';
  variant?: 'default' | 'outline';
}

const RESET_DELAY_MS = 2400;

const CopyEmailButton = ({
  label,
  className,
  size = 'lg',
  variant = 'default',
}: CopyEmailButtonProps) => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    },
    []
  );

  const handleCopy = async () => {
    const ok = await copyToClipboard(SITE.email);
    if (!ok) {
      window.location.href = `mailto:${SITE.email}`;
      return;
    }
    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      timerRef.current = null;
    }, RESET_DELAY_MS);
  };

  return (
    <>
      <Button
        type="button"
        size={size}
        variant={variant}
        onClick={handleCopy}
        title={`Copy ${SITE.email}`}
        aria-label={
          copied
            ? `Copied ${SITE.email} to clipboard`
            : `${label} — copy ${SITE.email}`
        }
        className={cn('group cursor-pointer', className)}
      >
        {copied ? (
          <>
            <Check aria-hidden="true" className="size-4" strokeWidth={2.25} />
            <span>Copied {SITE.email}</span>
          </>
        ) : (
          <>
            <Copy
              aria-hidden="true"
              className="size-4 opacity-85 transition-transform duration-150 group-hover:scale-105"
              strokeWidth={1.85}
            />
            <span>{label}</span>
          </>
        )}
      </Button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `Copied ${SITE.email} to clipboard` : ''}
      </span>
    </>
  );
};

export default CopyEmailButton;
