import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    react({
      include: ["**/*.jsx", "**/*.js"], // <- Añade .js también
    }),
  ],
  server: {
    port: 5173,
    open: true,
  },
});
