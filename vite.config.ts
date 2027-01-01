import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// A user site is served from the domain root, so the base path is "/".
export default defineConfig({ base: "/", plugins: [react()] });
