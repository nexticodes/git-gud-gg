import { defineConfig } from "vitest/config";

export default defineConfig({
  // Resolve the "@/*" path alias from tsconfig (native Vite support).
  resolve: { tsconfigPaths: true },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
