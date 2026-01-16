import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Cette ligne autorise CodeSandbox à afficher le site
    allowedHosts: true,
  },
});
