import { defineConfig } from 'astro/config';
export default defineConfig({site:'https://dyilyan-oh.github.io',base:process.env.GITHUB_ACTIONS==='true'?'/grimoire':'/'});
