import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: "/", // asegúrate de que esté bien si usas dominio raíz
  server: {
    host: "0.0.0.0", // más compatible con Docker y VPS que "::"
    port: 3000,
    strictPort: true,
    allowedHosts: [
    //   "nm7arm-ip-149-74-25-81.tunnelmole.net",
      // puedes añadir más hosts si quieres
    ],
  },
  build: {
    target: "esnext",
    outDir: "dist",
    chunkSizeWarningLimit: 2500, // puedes subirlo si no quieres el warning
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: [
            "react",
            "react-dom",
            "react-router-dom",
            "@heroicons/react",
            // cualquier otra librería pesada
          ],
        },
      },
    },
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
