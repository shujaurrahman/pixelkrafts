import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// AI search and answer engines, named so the welcome is explicit: we want
// ChatGPT, Perplexity, Claude, Gemini, Copilot and Apple to read and cite the site.
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "Google-Extended",
  "GoogleOther",
  "Applebot",
  "Applebot-Extended",
  "Bingbot",
  "DuckAssistBot",
  "meta-externalagent",
  "MistralAI-User",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlers, allow: "/" },
    ],
    sitemap: new URL("/sitemap.xml", site.url).href,
    host: site.url.origin,
  };
}
