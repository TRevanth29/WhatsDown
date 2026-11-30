import { defineConfig } from "vite";

// ===== 1. BUILD THE REACT CHAT PREVIEW =====

// Point Vite at the new page while the original pages stay in place.
export default defineConfig({
  base: "./",
  appType: "mpa",
  build: {
    rolldownOptions: {
      input: "react/chat.html",
    },
  },
});
