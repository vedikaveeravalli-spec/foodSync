const fs = require("fs")
const { GoogleGenAI } = require("@google/genai")

const MODEL = process.argv[2] || "gemini-flash-lite-latest"

const env = fs.readFileSync(".env.local", "utf8")
const line = env
  .split(/\r?\n/)
  .map((l) => l.replace(/^\uFEFF/, "").trim())
  .find((l) => l.startsWith("GEMINI_API_KEY="))

if (!line) {
  console.error("Missing GEMINI_API_KEY in .env.local")
  process.exit(1)
}

const apiKey = line.slice("GEMINI_API_KEY=".length).trim()

async function main() {
  const ai = new GoogleGenAI({ apiKey })
  const chat = ai.chats.create({
    model: MODEL,
  })
  const r = await chat.sendMessage({ message: "Say hello in one sentence." })
  console.log(r.text)
}

main().catch((e) => {
  console.error(e?.message ?? String(e))
  process.exit(1)
})
