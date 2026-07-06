import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

// Marca/dominio centralizados: trocar em src/config/site.ts e aqui (site).
export default defineConfig({
  site: "https://supercode.tn1.top",
  integrations: [tailwind(), sitemap()],
});
