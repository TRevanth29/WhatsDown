import { defineConfig } from "vite";

// ===== 1. BUILD THE TWO REACT PAGES =====

// Give each page its own address and keep built links relative to it.
export default defineConfig({
  base: "./",
  appType: "mpa",
  build: {
    rolldownOptions: {
      input: ["index.html", "chat.html"],
    },
  },
});
