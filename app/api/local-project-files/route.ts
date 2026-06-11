import { saveLocalProjectFile, type LocalProjectFilePayload } from "@/lib/local-file-storage";

export async function POST(request: Request) {
  let body: LocalProjectFilePayload;

  try {
    body = (await request.json()) as LocalProjectFilePayload;
  } catch {
    return Response.json({ error: "Request body must be JSON." }, { status: 400 });
  }

  try {
    const result = await saveLocalProjectFile(body);
    return Response.json({ status: "stored", ...result });
  } catch (error) {
    return Response.json(
      {
        error: error instanceof Error ? error.message : "Unable to save uploaded project file.",
      },
      { status: 400 }
    );
  }
}
