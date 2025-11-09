# Next.js Feedback Feature (TypeScript + Zod)

Minimal, production-friendly feedback feature using Next.js App Router, MongoDB (mongoose),
TypeScript, and Zod validation.

Structure:
- app/feedback: UI (Feedback page, form, list)
- app/api/feedback/route.ts: GET/POST API with validation
- lib/db.ts: mongoose connection (serverless-safe)
- lib/models/feedbackModel.ts: mongoose model with index
- types/feedback.ts: TS types
- tests/: minimal Vitest test for POST validation logic

Environment:
Create a `.env.local` with:
```
MONGODB_URI="mongodb+srv://<user>:<password>@cluster0.mongodb.net/feedback_app?retryWrites=true&w=majority"
```

Run:
- `pnpm i` or `npm i`
- `npm run dev`
- `npm run test` (runs vitest)

Note: Do not commit `.env.local`.
