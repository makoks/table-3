import { Buffer } from "node:buffer";
import { mkdir, writeFile } from "node:fs/promises";
import { basename, join } from "node:path";

export type LocalProjectFilePayload = {
  projectId?: string;
  projectCode?: string;
  projectTitle: string;
  fileName: string;
  mimeType?: string;
  fileBase64: string;
  mode: "update" | "new" | "document";
  documentType?: string;
};

export type LocalProjectFileSaveResult = {
  projectFolder: string;
  savedFileName: string;
  storagePath: string;
  bytes: number;
};

const defaultStoragePath = ["storage", "project-files"];

export function slugifyStorageSegment(value: string) {
  return (
    value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 80) || "project"
  );
}

export function buildProjectFolderName(payload: Pick<LocalProjectFilePayload, "projectCode" | "projectId" | "projectTitle">) {
  const code = payload.projectCode ? slugifyStorageSegment(payload.projectCode) : "";
  const title = slugifyStorageSegment(payload.projectTitle);
  const id = payload.projectId ? slugifyStorageSegment(payload.projectId) : "";
  if (code) return `${code}-${title}`;
  return id || title;
}

export function sanitizeUploadFileName(fileName: string) {
  const safeBaseName = basename(fileName)
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return safeBaseName || "uploaded-project-file";
}

export async function saveLocalProjectFile(
  payload: LocalProjectFilePayload,
  options: { storageRoot?: string } = {}
): Promise<LocalProjectFileSaveResult> {
  const projectTitle = payload.projectTitle.trim();
  const fileName = payload.fileName.trim();
  const fileBase64 = payload.fileBase64.includes(",")
    ? payload.fileBase64.split(",").pop() ?? ""
    : payload.fileBase64;

  if (!projectTitle || !fileName || !fileBase64) {
    throw new Error("projectTitle, fileName, and fileBase64 are required.");
  }

  const projectFolder = buildProjectFolderName({ ...payload, projectTitle });
  const savedFileName = `${new Date().toISOString().replace(/[:.]/g, "-")}-${sanitizeUploadFileName(fileName)}`;
  const storageRoot = options.storageRoot ?? join(process.cwd(), ...defaultStoragePath);
  const folderPath = join(storageRoot, projectFolder);
  const filePath = join(folderPath, savedFileName);
  const fileBuffer = Buffer.from(fileBase64, "base64");

  await mkdir(folderPath, { recursive: true });
  await writeFile(filePath, fileBuffer);

  return {
    projectFolder,
    savedFileName,
    storagePath: [...defaultStoragePath, projectFolder, savedFileName].join("/"),
    bytes: fileBuffer.byteLength,
  };
}
