import { StrictMode, useEffect } from 'react';
import App from './App';
import { watchSystemTheme } from './lib/theme';

export const Root = () => {
  useEffect(watchSystemTheme, []);

  return (
    <StrictMode>
      <App />
    </StrictMode>
  );
};
