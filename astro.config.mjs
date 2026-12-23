import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  site: "https://mediasanitasi.example",
  // Astro 7 drops the space between inline elements by default; keep the spacing the pages were written for.
  compressHTML: true,
  integrations: [react()],
});
