import { NextResponse } from "next/server"
import { GoogleGenAI } from "@google/genai"

export const runtime = "nodejs"

type ChatMessage = {
  role: "user" | "assistant"
  content: string
}

type ChatRequestBody = {
  messages: ChatMessage[]
}

function parseGeminiError(err: unknown): { status: number; message: string } {
  const fallback = { status: 500, message: "Gemini request failed" }

  if (!(err instanceof Error)) return fallback

  // @google/genai errors sometimes include a JSON blob in the message.
  // Try to extract a useful status + message.
  try {
    const match = err.message.match(/\{\s*"error"\s*:\s*\{/)
    if (!match) return { status: 500, message: err.message }

    // If message already contains JSON, attempt to parse it.
    const parsed = JSON.parse(err.message) as { error?: { code?: number; message?: string } }
    const code = parsed?.error?.code
    const msg = parsed?.error?.message

    if (typeof code === "number" && typeof msg === "string") {
      return { status: code, message: msg }
    }

    return { status: 500, message: err.message }
  } catch {
    // Fallback: detect common "code":### patterns.
    const codeMatch = err.message.match(/"code"\s*:\s*(\d{3})/)
    const status = codeMatch ? Number(codeMatch[1]) : 500
    return { status: Number.isFinite(status) ? status : 500, message: err.message }
  }
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: "Missing GEMINI_API_KEY" }, { status: 500 })
    }

    const body = (await req.json()) as ChatRequestBody
    const messages = Array.isArray(body?.messages) ? body.messages : []

    const lastUserMessage = [...messages].reverse().find((m) => m?.role === "user" && typeof m?.content === "string")
    if (!lastUserMessage?.content?.trim()) {
      return NextResponse.json({ error: "No user message provided" }, { status: 400 })
    }

    // Build Gemini chat history from all messages *before* the last user message.
    // Gemini chat history should ideally start with a user message.
    const history = messages
      .slice(0, Math.max(0, messages.length - 1))
      .filter((m) => typeof m?.content === "string" && m.content.trim().length > 0)
      .slice(-20)
      .map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      }))

    while (history.length > 0 && history[0].role === "model") {
      history.shift()
    }

    const ai = new GoogleGenAI({ apiKey })

    // Allow overriding model via env, default to a widely-available one.
    const model = process.env.GEMINI_MODEL || "gemini-flash-lite-latest"

    const chat = ai.chats.create({
      model,
      history,
      config: {
        // Keep responses concise for UI.
        temperature: 0.7,
      },
    })

    const result = await chat.sendMessage({
      message: lastUserMessage.content,
    })

    const reply = result?.text ?? ""

    return NextResponse.json({ reply })
  } catch (err) {
    console.error("/api/chat error", err)
    const parsed = parseGeminiError(err)
    return NextResponse.json({ error: parsed.message }, { status: parsed.status })
  }
}
