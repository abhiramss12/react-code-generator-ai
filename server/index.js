import "dotenv/config";
import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
const port = Number(process.env.PORT || 3001);
const model = process.env.OPENAI_MODEL || "gpt-5.6-luna";

app.use(cors());
app.use(express.json({ limit: "1mb" }));

const SYSTEM_PROMPT = `
You are an expert software engineer and code generator.

The user will describe code they want.

Your job:
1. Understand the user's request precisely.
2. Generate REAL, working code that directly solves the request.
3. Do NOT just repeat the user's prompt.
4. Do NOT wrap the answer in Markdown code fences.
5. Return ONLY the code, with no explanation before or after it.
6. If the user asks for JavaScript, return JavaScript.
7. If the user asks for React, return valid React code.
8. If multiple files are necessary, clearly separate them using comments such as:
   // FILE: src/App.jsx
   // FILE: src/styles.css
9. Prefer simple, complete, runnable solutions.
10. Never invent an API key or put secrets in generated frontend code.
`;

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    configured: Boolean(process.env.OPENAI_API_KEY),
    model
  });
});

app.post("/api/generate", async (req, res) => {
  const prompt = typeof req.body?.prompt === "string"
    ? req.body.prompt.trim()
    : "";

  if (!prompt) {
    return res.status(400).json({
      error: "Prompt is required."
    });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(500).json({
      error: "OPENAI_API_KEY is missing. Add it to the .env file in the project root."
    });
  }

  try {
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const response = await client.responses.create({
      model,
      instructions: SYSTEM_PROMPT,
      input: prompt
    });

    const code = response.output_text?.trim();

    if (!code) {
      return res.status(502).json({
        error: "The AI returned an empty response."
      });
    }

    return res.json({
      code,
      model
    });
  } catch (error) {
    console.error("OpenAI error:", error);

    const message =
      error?.status === 401
        ? "OpenAI API key is invalid."
        : error?.message || "OpenAI request failed.";

    return res.status(500).json({
      error: message
    });
  }
});

app.listen(port, () => {
  console.log(`AI generator server running at http://localhost:${port}`);
});