import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { structuredData } from "./src/lib/structured-data";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "vite-plugin-structured-data",
      transformIndexHtml() {
        return [
          {
            tag: "script",
            attrs: { id: "site-structured-data", type: "application/ld+json" },
            // Embed in initial HTML, escaping content that could close the script tag.
            children: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
            injectTo: "head",
          },
        ];
      },
    },
  ],
  resolve: {
    tsconfigPaths: true,
  },
});
