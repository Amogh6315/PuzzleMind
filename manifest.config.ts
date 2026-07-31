import { defineManifest } from "@crxjs/vite-plugin";

export default defineManifest({
  manifest_version: 3,

  name: "PuzzleMind",

  description: "AI powered LinkedIn Puzzle Solver",

  version: "1.0.0",

  action: {
    default_title: "PuzzleMind",
    default_popup: "src/popup/index.html",
  },

  background: {
    service_worker: "src/background/background.ts",
    type: "module",
  },

  permissions: [
    "storage",
    "activeTab",
    "scripting",
  ],

  host_permissions: [
    "https://www.linkedin.com/*",
  ],

  content_scripts: [
    {
      matches: [
        "https://www.linkedin.com/games/*",
      ],
      js: [
        "src/content/content.ts",
      ],
    },
  ],
});