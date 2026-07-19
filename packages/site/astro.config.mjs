import { defineConfig } from 'astro/config';

// No framework integrations needed: the whole point of this site is
// that the components it demos are plain Custom Elements, consumable
// without React/Vue/Svelte/etc. `site:` is left unset until there's a
// real deployment domain.
export default defineConfig({});
