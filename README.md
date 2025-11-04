# Agentic Book Studio

Agentic Book Studio is a Next.js application that orchestrates a full-stack book generation pipeline powered by Google Gemini, Google Docs, and n8n.

Use the interface to capture positioning, structure, and voice requirements for a long-form manuscript. The app produces:

- A complete, typed JSON blueprint for the book (front matter → chapters → back matter) with image prompts.
- A ready-to-import n8n workflow that chains the app’s APIs for one-click operations.
- A Google Docs export that materialises the blueprint as a collaborative document.

## Requirements

- Node.js 18+
- npm
- Google Gemini API key (`GEMINI_API_KEY`)
- Google Cloud service account with Docs & Drive scopes

## Environment

Copy `.env.example` to `.env.local` and populate:

```
GEMINI_API_KEY=your_gemini_key
GEMINI_MODEL_NAME=gemini-1.5-pro
GOOGLE_SERVICE_ACCOUNT_EMAIL=service-account@project.iam.gserviceaccount.com
GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_DRIVE_PARENT_FOLDER_ID=optional_folder_for_exports
NEXT_PUBLIC_BASE_URL=https://agentic-6f54ace7.vercel.app
```

The private key must retain newline escape sequences (`\\n`).

## Scripts

- `npm run dev` — start the development server
- `npm run build` — compile for production
- `npm run start` — run the compiled build
- `npm run lint` — lint with ESLint / Next.js rules

## Architecture

- **UI**: App Router + TailwindCSS. Client components handle config editing, book preview, workflow export, and Google Doc generation.
- **AI**: `/api/generate` calls Gemini via `@google/generative-ai`, forcing JSON adherence through a zod schema cast.
- **Docs**: `/api/export` uses the Google Docs & Drive APIs to create and populate a manuscript.
- **Automation**: `/api/workflow` assembles an n8n workflow touching the deployed endpoints for turnkey automation.

## Deploy

Ensure environment variables are configured in Vercel, then:

```
npm run build
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-6f54ace7
```

After deployment propagates, verify:

```
curl https://agentic-6f54ace7.vercel.app
```

## Notes

- The Gemini response is validated against `BookBlueprintSchema`. Any deviation throws an actionable error back to the UI.
- `GOOGLE_DRIVE_PARENT_FOLDER_ID` is optional; omit to keep exports in the service account root.
- The generated n8n workflow imports as JSON and expects the app to be reachable at `NEXT_PUBLIC_BASE_URL`.
