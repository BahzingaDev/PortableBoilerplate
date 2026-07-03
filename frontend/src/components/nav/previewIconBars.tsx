import type { IconBarItem } from './IconBar';

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.88c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.55 9.55 0 0 1 12 6.82c.85 0 1.7.12 2.5.34 1.9-1.29 2.74-1.02 2.74-1.02.56 1.37.21 2.39.11 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.77c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M5.3 3.5A2.3 2.3 0 1 1 5.3 8a2.3 2.3 0 0 1 0-4.6ZM3.4 9.6h3.8v10.9H3.4Zm6.1 0h3.6v1.5h.05c.5-.95 1.74-1.95 3.58-1.95 3.83 0 4.54 2.52 4.54 5.8v5.55h-3.8v-4.92c0-1.18-.02-2.69-1.64-2.69-1.64 0-1.9 1.28-1.9 2.6v5H9.5Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.4 7.2a2.8 2.8 0 0 0-2-2C17.7 4.7 12 4.7 12 4.7s-5.7 0-7.4.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2.1 12c0 1.6.15 3.2.5 4.8a2.8 2.8 0 0 0 2 2c1.7.5 7.4.5 7.4.5s5.7 0 7.4-.5a2.8 2.8 0 0 0 2-2c.34-1.6.5-3.2.5-4.8s-.16-3.2-.5-4.8ZM10 15.2V8.8l5.5 3.2Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.9 3H22l-6.8 7.8L23.2 21H17l-4.9-6.4L6.5 21H3.4l7.2-8.3L2.9 3h6.4l4.4 5.8Zm-1.1 16h1.7L8.4 4.9H6.6Z" />
    </svg>
  );
}

export const socialIconItems: readonly IconBarItem[] = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/', icon: <GitHubIcon />, accentColour: '#8b5cf6', target: '_blank' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: <LinkedInIcon />, accentColour: '#0a66c2', target: '_blank' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/', icon: <YouTubeIcon />, accentColour: '#ff0033', target: '_blank' },
  { id: 'x', label: 'X', href: 'https://x.com/', icon: <XIcon />, accentColour: '#64748b', target: '_blank' },
];
