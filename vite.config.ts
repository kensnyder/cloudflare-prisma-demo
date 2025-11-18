import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig(async ({ mode }) => ({
	server: {
		port: 6300,
		proxy: {
			"/api": {
				target: "http://127.0.0.1:6301",
				changeOrigin: true,
			}
		},
	},
	resolve: {
		alias: {
			"~": path.resolve(__dirname, "src"),
		},
	},
	plugins: [
		react(),
		...(mode === 'development' ? [] : [(await import("@cloudflare/vite-plugin")).cloudflare()])
	],
}));
