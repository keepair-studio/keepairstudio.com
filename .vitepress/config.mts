import { defineConfig } from "vitepress";

export default defineConfig({
  title: "Keepair Studio",
  description: "Keepair Studio LLC makes free, open-source software that leaves you in charge of your own keys and data.",
  lang: "en",
  srcExclude: ["README.md", "CONTRIBUTING.md"],
  sitemap: { hostname: "https://keepairstudio.com" },
  head: [["link", { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }]],
  themeConfig: {
    logo: "/favicon.svg",
    nav: [
      { text: "Projects", link: "/#projects" },
      { text: "Contact", link: "/#contact" },
      { text: "Privacy", link: "/privacy" },
    ],
  },
});
