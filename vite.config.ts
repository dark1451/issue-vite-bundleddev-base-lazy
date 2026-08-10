import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  base: "/web-packages",
  experimental: {
    bundledDev: true,
  },
  plugins: [react()],
});
