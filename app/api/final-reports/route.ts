import { buildFinalReportPrompt, type FinalReportRequest } from "@/lib/final-report-generation";
import { getOpenAIOutputText } from "@/lib/proposal-extraction";
import { DEFAULT_OPENAI_MODEL, getRuntimeEnv } from "@/lib/runtime-env";

export async function POST(request: Request) {
  const runtimeEnv = getRuntimeEnv();

  if (!runtimeEnv.OPENAI_API_KEY) {
    return Response.json(
      { error: "Missing OPENAI_API_KEY server environment variable." },
      { status: 500 }
    );
  }

  let body: FinalReportRequest;
  try {
    body = (await request.json()) as FinalReportRequest;
  } catch {
    return Response.json({ error: "Request body must be JSON." }, { status: 400 });
  }

  if (!body.project?.title) {
    return Response.json({ error: "project.title is required." }, { status: 400 });
  }

  const openAIResponse = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${runtimeEnv.OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: runtimeEnv.OPENAI_MODEL ?? DEFAULT_OPENAI_MODEL,
      input: [
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text: buildFinalReportPrompt(body),
            },
          ],
        },
      ],
    }),
  });

  const responseBody = await openAIResponse.json();

  if (!openAIResponse.ok) {
    return Response.json(
      {
        error: "OpenAI final report request failed.",
        detail:
          typeof responseBody === "object" &&
          responseBody !== null &&
          "error" in responseBody
            ? responseBody.error
            : responseBody,
      },
      { status: openAIResponse.status }
    );
  }

  const content = getOpenAIOutputText(responseBody);
  if (!content) {
    return Response.json(
      { error: "OpenAI response did not include report text." },
      { status: 502 }
    );
  }

  return Response.json({
    content,
    generatedAt: new Date().toISOString(),
    model: runtimeEnv.OPENAI_MODEL ?? DEFAULT_OPENAI_MODEL,
    openaiResponseId:
      typeof responseBody === "object" && responseBody !== null && "id" in responseBody
        ? responseBody.id
        : null,
  });
}
