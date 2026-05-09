// Centralized store for long prompt strings used in MDX intel posts.
// MDX's JSX expression attributes do not reliably pass multi-line template
// literals through to client components, so we look prompts up by id instead.

export const PROMPTS: Record<string, string> = {
  "pre-call-briefing.briefing": `You are my pre-call analyst. I am about to walk into a call with a prospective client and I need you to brief me in under 400 words.

Here is everything I have on them:

[PASTE_ALL_CONTEXT_HERE]

Output exactly four sections, in this order, no preamble.

SECTION 1 — WHO THEY ARE IN ONE LINE
A single sentence that captures who this person is and what they actually do day to day. Not their title. The job.

SECTION 2 — THE THREE THINGS KEEPING THEM UP
The top three problems they are most likely sitting with right now. Rank them. Tell me which one they will not say out loud and why.

SECTION 3 — THE OBJECTION I WILL HEAR
The single objection that is most likely to come up in the first 10 minutes of the call. Write it in their voice, the way they would actually phrase it.

SECTION 4 — THE OPENER
A two-sentence opener I can use in the first 30 seconds of the call. It must reference something specific from the context above. No generic "saw you're working on X" lines. Show me you read the material.

Rules:
- No bullet points unless I asked for a list
- No phrases like "based on the information provided"
- Write like you are texting a friend who is about to walk into a meeting
- If the context is thin, say so in one line and tell me what to grab before the call`,

  "filestream-weekend.schema": `You are a senior backend engineer. I am building a video review tool called FileStream. Internal team use, expected scale: 50 concurrent users, 5,000 videos in year 1.

Core flows:
- Anyone on the team can upload a video (up to 2GB)
- Each upload gets a unique shareable URL
- Anyone with the URL can scrub the video and leave timestamped comments
- Comments thread; replies are flat (no nesting beyond one level)
- A weekly digest emails each user the videos they were @-mentioned in

Output exactly two artifacts.

ARTIFACT 1 — POSTGRES SCHEMA
Write the SQL for every table I need. Use UUIDs as primary keys. Add the indexes I will actually need at this scale, no more. Use snake_case. Add a one-line comment above each table explaining what it stores.

ARTIFACT 2 — FASTAPI ROUTE MAP
Write the full route table as a markdown table with columns: METHOD, PATH, AUTH, RESPONSE, ONE-LINE PURPOSE. Group by resource. No code yet. Just the contract.

Rules:
- Do not invent features. Build only what the flows above require.
- No microservices. One FastAPI app.
- If a decision has two reasonable answers, pick one and move on. Tell me in one sentence at the end why you picked it.
- Keep the schema under 8 tables. If you can't, push back and tell me which flow needs to be cut.`,

  "filestream-weekend.player": `Build the FileStream review screen as a single Next.js page (App Router, RSC). One file, all components co-located.

Layout:
- Left 70% of viewport: HTML5 video player. No custom controls — use the native ones. Add a thin scrubber overlay underneath that shows comment dots at their timestamps.
- Right 30%: comment pane. Sticky to viewport. Shows all comments sorted by timestamp ascending.
- Each comment shows: avatar, name, timestamp (clickable to seek), comment body, optional one reply input.
- Clicking a comment dot in the scrubber seeks the video AND highlights that comment in the right pane.
- A new-comment box pinned to the bottom of the right pane that auto-attaches the current playhead time.

Constraints:
- Dark mode only. Use #000 background, white text, [BRAND_ACCENT] for active states.
- Tailwind only. No CSS modules.
- Use [API_BASE_URL] for the backend. Show me the exact fetch shape.
- No client-side routing inside this page. Everything happens via state.
- Keyboard: J/K to seek -5s/+5s, space to play/pause, C to focus the comment box.

Generate the full file. After the file, list every assumption you made in 6 bullets or fewer. If something is genuinely ambiguous, ask me before you generate.`,
};
