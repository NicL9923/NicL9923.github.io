import { StrictMode } from 'react';
import App from './App';

// Shared by the browser entry and the build-time prerender so both render
// the same tree. The theme storage key "theme" is handled by index.html
// before paint and by src/lib/theme.ts after hydration.
export const Root = () => (
  <StrictMode>
    <App />
  </StrictMode>
);
