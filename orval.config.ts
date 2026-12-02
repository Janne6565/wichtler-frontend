import { defineConfig } from "orval";

// Regenerate with the backend running locally on :8080: `bun gen:api`.
export default defineConfig({
  wichtler: {
    input: { target: "http://localhost:8080/v3/api-docs" },
    output: {
      mode: "tags-split",
      target: "src/api/generated",
      schemas: "src/api/generated/model",
      client: "axios-functions",
      clean: true,
      override: {
        mutator: { path: "src/api/axios-instance.ts", name: "customInstance" },
      },
    },
  },
});
