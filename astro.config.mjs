// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import icon from "astro-icon";
import sitemap from "@astrojs/sitemap";
import { ViteToml } from "vite-plugin-toml";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://wdsdsasdzx.github.io",
  base: "/ai-atlas",
  redirects: {
    "/entry/openai-agents/": "/ai-atlas/entry/openai-agents-sdk/",
    "/entry/qwen4-max/": "/ai-atlas/entry/2026-11-16-qwen4-max/",
    "/entry/vllm-v0340/": "/ai-atlas/entry/2026-11-16-vllm-034/",
    "/entry/ollama-v04017/": "/ai-atlas/entry/2026-11-10-ollama-04017/",
    "/entry/deepseek-app-api/": "/ai-atlas/entry/2026-11-13-deepseek-app-api/",
    "/entry/opencode-v240/": "/ai-atlas/entry/2026-11-23-opencode-240/",
    "/entry/transformers-v5240/": "/ai-atlas/entry/2026-11-21-transformers-524/",
  },
  trailingSlash: "always",
  integrations: [mdx(), icon(), sitemap()],
  vite: { plugins: [tailwindcss(), ViteToml()] },
});
