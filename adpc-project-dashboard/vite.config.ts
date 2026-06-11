import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import { buildLocalDemoFinalReport, type FinalReportRequest } from "../lib/final-report-generation";
import { saveLocalProjectFile, type LocalProjectFilePayload } from "../lib/local-file-storage";

const storageRoot = fileURLToPath(new URL("../storage/project-files", import.meta.url));

function localProjectFileStoragePlugin(): Plugin {
  return {
    name: "local-project-file-storage",
    configureServer(server) {
      server.middlewares.use("/api/local-project-files", async (request, response) => {
        if (request.method !== "POST") {
          response.statusCode = 405;
          response.setHeader("Content-Type", "application/json");
          response.end(JSON.stringify({ error: "Method not allowed." }));
          return;
        }

        try {
          const chunks: Buffer[] = [];
          for await (const chunk of request) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }

          const payload = JSON.parse(Buffer.concat(chunks).toString("utf8")) as LocalProjectFilePayload;
          const result = await saveLocalProjectFile(payload, { storageRoot });
          response.statusCode = 200;
          response.setHeader("Content-Type", "application/json");
          response.end(JSON.stringify({ status: "stored", ...result }));
        } catch (error) {
          response.statusCode = 400;
          response.setHeader("Content-Type", "application/json");
          response.end(
            JSON.stringify({
              error: error instanceof Error ? error.message : "Unable to save uploaded project file.",
            })
          );
        }
      });

      server.middlewares.use("/api/final-reports", async (request, response) => {
        if (request.method !== "POST") {
          response.statusCode = 405;
          response.setHeader("Content-Type", "application/json");
          response.end(JSON.stringify({ error: "Method not allowed." }));
          return;
        }

        try {
          const payload = (await readJsonBody(request)) as FinalReportRequest;
          if (!payload.project?.title) {
            throw new Error("project.title is required.");
          }
          response.statusCode = 200;
          response.setHeader("Content-Type", "application/json");
          response.end(
            JSON.stringify({
              content: buildLocalDemoFinalReport(payload),
              generatedAt: new Date().toISOString(),
              model: "local-demo-final-report-generator",
            })
          );
        } catch (error) {
          response.statusCode = 400;
          response.setHeader("Content-Type", "application/json");
          response.end(
            JSON.stringify({
              error: error instanceof Error ? error.message : "Unable to generate final report.",
            })
          );
        }
      });
    },
  };
}

async function readJsonBody(request: NodeJS.ReadableStream) {
  const chunks: Buffer[] = [];
  for await (const chunk of request) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

export default defineConfig({
  plugins: [localProjectFileStoragePlugin()],
});
