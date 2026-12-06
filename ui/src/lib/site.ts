// Site mode settings.
// "showcase" mode builds a static copy of the public marketing pages for GitHub Pages.
// In showcase mode, the hosted service is shut down, so all sign-up and login
// links point to the GitHub repository instead.

export const isShowcase = process.env.NEXT_PUBLIC_SITE_MODE === 'showcase';

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const GITHUB_URL = 'https://github.com/Kushagrabainsla/sentinel';

// next/image does not add basePath to static "src" strings, so add it here.
export const asset = (path: string) => `${basePath}${path}`;
