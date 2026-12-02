# Vertex search Context configuration

Use the existing private dataset in GROQ mode with a **published** perspective and this content scope:

```groq
_type in ["course", "lesson", "video", "category", "instructor"]
```

Suggested Context Instructions:

- Resolve a lesson’s parent through `course.modules[].lessons[]._ref`. Module and lesson numbers come from their array positions.
- Search lesson title and `pt::text(notes)` using separate wildcarded keywords combined with OR. Prefer exact title concepts over a generic notes hit.
- Join indexed video moments to lessons by the canonical video URL. Use a matching chapter first and only fall back to matching chunks when no chapter matches. Return individual matching snippets, never complete chapter/chunk arrays or transcripts.
- Video documents are internal and never standalone results. Titles, durations and timestamps must come from published records; never estimate a timestamp from lesson notes.

Use a Context Viewer organization token and keep it and the OpenAI key in `.env.local` or the deployment secret store. Verify these instructions against a draft endpoint before updating any production Context endpoint. Insights is not enabled. The application still searches published content without the optional Context and OpenAI settings.
