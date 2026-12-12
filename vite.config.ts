import { SITE } from './src/lib/site.ts';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-profile',
      transformIndexHtml() {
        return [
          {
            tag: 'script',
            attrs: { type: 'application/ld+json' },
            children: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Nicolas Layne',
              url: 'https://nicolas.wildflowersranch.com/',
              image:
                'https://nicolas.wildflowersranch.com/nicolas-layne-460.jpg',
              jobTitle: 'Senior Software Engineer',
              worksFor: {
                '@type': 'Organization',
                name: 'Microsoft',
                url: 'https://www.microsoft.com/',
              },
              knowsAbout: [
                'Front-end engineering',
                'Cloud products',
                'AI agent orchestration',
                'Developer tooling',
              ],
              sameAs: [SITE.githubUrl, SITE.linkedinUrl],
            }),
          },
        ];
      },
    },
  ],
  base: '/',
  build: {
    outDir: 'dist',
  },
});
