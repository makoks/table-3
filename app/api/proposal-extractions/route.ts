import { DEFAULT_OPENAI_MODEL, getRuntimeEnv } from "@/lib/runtime-env";
import {
  getOpenAIOutputText,
  type ProposalExtraction,
  proposalExtractionPrompt,
  proposalExtractionTextFormat,
  validateRequiredProposalFields,
} from "@/lib/proposal-extraction";

type ExtractionRequest = {
  fileName?: string;
  mimeType?: string;
  fileBase64?: string;
};

const acceptedMimeTypes = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

export async function POST(request: Request) {
  const runtimeEnv = getRuntimeEnv();

  if (!runtimeEnv.OPENAI_API_KEY) {
    return Response.json(
      { error: "Missing OPENAI_API_KEY server environment variable." },
      { status: 500 }
    );
  }

  let body: ExtractionRequest;
  try {
    body = (await request.json()) as ExtractionRequest;
  } catch {
    return Response.json({ error: "Request body must be JSON." }, { status: 400 });
  }

  const fileName = body.fileName?.trim();
  const mimeType = body.mimeType?.trim();
  const fileBase64 = body.fileBase64?.trim();

  if (!fileName || !mimeType || !fileBase64) {
    return Response.json(
      { error: "fileName, mimeType, and fileBase64 are required." },
      { status: 400 }
    );
  }

  if (!acceptedMimeTypes.has(mimeType)) {
    return Response.json(
      { error: `Unsupported MIME type: ${mimeType}` },
      { status: 415 }
    );
  }

  const maxRetries = 2;
  let previousMissingFields: string[] = [];
  let lastExtraction: ProposalExtraction | null = null;

  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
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
                type: "input_file",
                filename: fileName,
                file_data: `data:${mimeType};base64,${fileBase64}`,
              },
              {
                type: "input_text",
                text:
                  attempt === 0
                    ? proposalExtractionPrompt
                    : `${proposalExtractionPrompt}\n\nRetry ${attempt}/${maxRetries}. Previous extraction missed: ${previousMissingFields.join(", ")}. Re-read the document and extract those fields when they are present.`,
              },
            ],
          },
        ],
        text: {
          format: proposalExtractionTextFormat,
        },
      }),
    });

    const responseBody = await openAIResponse.json();

    if (!openAIResponse.ok) {
      return Response.json(
        {
          error: "OpenAI extraction request failed.",
          detail:
            typeof responseBody === "object" &&
            responseBody !== null &&
            "error" in responseBody
              ? responseBody.error
              : responseBody,
          attempts: attempt + 1,
        },
        { status: openAIResponse.status }
      );
    }

    const outputText = getOpenAIOutputText(responseBody);
    if (!outputText) {
      return Response.json(
        {
          error: "OpenAI response did not include structured output text.",
          attempts: attempt + 1,
        },
        { status: 502 }
      );
    }

    let extraction: ProposalExtraction;
    try {
      extraction = JSON.parse(outputText) as ProposalExtraction;
    } catch {
      return Response.json(
        {
          error: "OpenAI returned output, but it was not valid JSON.",
          outputText,
          attempts: attempt + 1,
        },
        { status: 502 }
      );
    }

    lastExtraction = extraction;
    previousMissingFields = validateRequiredProposalFields(extraction);

    if (previousMissingFields.length === 0) {
      return Response.json({
        status: "accepted",
        source: {
          fileName,
          mimeType,
        },
        extraction,
        missingFields: [],
        attempts: attempt + 1,
        retryCount: attempt,
        openaiResponseId:
          typeof responseBody === "object" && responseBody !== null && "id" in responseBody
            ? responseBody.id
            : null,
      });
    }
  }

  return Response.json(
    {
      status: "rejected",
      error: "Required proposal fields are still missing after 2 retries.",
      source: {
        fileName,
        mimeType,
      },
      extraction: lastExtraction,
      missingFields: previousMissingFields,
      attempts: maxRetries + 1,
      retryCount: maxRetries,
    },
    { status: 422 }
  );
}
