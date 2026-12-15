import { copyFile } from "node:fs/promises";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const isGitHubActions = process.env.GITHUB_ACTIONS === "true";

export default defineConfig({
  base: isGitHubActions ? "/cybersimman-profile/" : "/",
  plugins: [
    react(),
    {
      name: "github-pages-route-fallback",
      apply: "build",
      async closeBundle() {
        await copyFile("dist/index.html", "dist/404.html");
      },
    },
  ],
});
