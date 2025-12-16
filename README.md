# Smart Food Finder

## Gemini-powered chat (local setup)
1) Create a local env file in the project root:
- Copy `.env.example` to `.env.local`
- Set `GEMINI_API_KEY` to your Gemini API key

2) Install deps:
- `npm install`

3) Run the dev server:
- `npm run dev`

4) Test it:
- Open the app in your browser and use the chatbot.
- Or call the API directly:
  - `POST http://localhost:3000/api/chat`
  - JSON body:
    ```json
    {"messages":[{"role":"user","content":"Hello!"}]}
    ```

Notes:
- The API key is only used server-side (in `app/api/chat/route.ts`).
- `.env.local` is ignored via `.gitignore` so it won’t be pushed to GitHub.
- Optional: set `GEMINI_MODEL` in `.env.local` to override the default model (default is `gemini-flash-lite-latest`).
