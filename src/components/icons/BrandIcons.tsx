import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export const ReactIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
    <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
    <ellipse cx="12" cy="12" rx="10" ry="4.1" strokeWidth="1.5" />
    <ellipse
      cx="12"
      cy="12"
      rx="10"
      ry="4.1"
      strokeWidth="1.5"
      transform="rotate(60 12 12)"
    />
    <ellipse
      cx="12"
      cy="12"
      rx="10"
      ry="4.1"
      strokeWidth="1.5"
      transform="rotate(120 12 12)"
    />
  </svg>
);

export const TypeScriptIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="3" strokeWidth="1.6" />
    <path
      d="M7 11.5h5.5M9.75 11.5V17.5M17.2 12.7c-.4-.7-1.1-1.1-2-1.1-1.1 0-1.9.6-1.9 1.5 0 .9.6 1.3 1.9 1.6 1.3.3 2.1.8 2.1 1.8 0 1-.9 1.7-2.2 1.7-1.1 0-1.9-.4-2.4-1.1"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CSharpIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
    <path
      d="M11.4 7.8A4.8 4.8 0 1 0 11.4 16.2"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M15.6 8.5v7M19.2 8.5v7M14.2 10.6h6.4M14.2 13.8h6.4"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export const DotNetIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
    <circle cx="5.5" cy="15.5" r="1.4" fill="currentColor" stroke="none" />
    <path
      d="M9 16.5V8l5.2 8.5V8M17 12.2h3.5M17 8h4M17 16.5h4M17 8v8.5"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const AzureIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
    <path
      d="M13.2 4.5 5.8 18h4.5l4.4-8 3.5 8H21L13.2 4.5Z"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M9.8 14.5h5.8" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const GitHubIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.35 9.35 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z"
    />
  </svg>
);

export const LinkedInIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
  </svg>
);

export const MicrosoftIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <rect x="3" y="3" width="8.5" height="8.5" rx="1" />
    <rect x="12.5" y="3" width="8.5" height="8.5" rx="1" />
    <rect x="3" y="12.5" width="8.5" height="8.5" rx="1" />
    <rect x="12.5" y="12.5" width="8.5" height="8.5" rx="1" />
  </svg>
);
