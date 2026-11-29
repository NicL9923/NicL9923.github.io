import type { MouseEvent } from 'react';
import { Moon, Sun } from 'lucide-react';
import { toggleTheme } from '../../lib/theme';
import { Button } from '../ui/button';

const handleToggle = (event: MouseEvent<HTMLButtonElement>) => {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = event.clientX > 0 ? event.clientX : rect.left + rect.width / 2;
  const y = event.clientY > 0 ? event.clientY : rect.top + rect.height / 2;
  toggleTheme({ x, y });
};

// The icon and label follow the `dark` class on <html>, which the inline
// script in index.html sets before paint. The prerendered markup is then
// right for both themes and hydration never has to swap it.
const LightDarkModeToggle = () => (
  <Button
    type="button"
    variant="outline"
    size="icon-lg"
    onClick={handleToggle}
    className="cursor-pointer rounded-full bg-background/80 shadow-xs transition-transform duration-150 active:scale-95"
  >
    <Moon aria-hidden="true" className="size-4 dark:hidden" strokeWidth={1.8} />
    <Sun
      aria-hidden="true"
      className="hidden size-4 dark:block"
      strokeWidth={1.8}
    />
    <span className="sr-only dark:hidden">Switch to dark mode</span>
    <span className="sr-only hidden dark:inline">Switch to light mode</span>
  </Button>
);

export default LightDarkModeToggle;
