/// <reference types="vite/client" />

// Injected by vite.config.ts at build time (ISO date of latest git commit)
declare const __LAST_UPDATED__: string;

declare module 'virtual:blog-content' {
  import type { BlogPost } from '@/lib/blog-content-loader';
  export const markdownPosts: BlogPost[];
}