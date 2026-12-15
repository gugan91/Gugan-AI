# Architecture and engineering notes

## Request flow

1. The client submits a question, mode and bounded recent conversation context to `/api/chat`. Job-fit mode also sends a job description.
2. The Netlify adapter reads provider configuration from the server environment and forwards the request to the orchestration layer.
3. Portfolio and job-fit modes rank curated public evidence with BGE embeddings and cosine similarity. Document embeddings can be cached in a warm function process; no persistent vector database is required for this corpus.
4. Web mode retrieves search snippets from Tavily instead of using personal profile evidence.
5. The selected evidence and conversation context are passed to the language model. The result contains an answer and supporting sources.
6. The client formats the response. Local portfolio fallback is available for some failures and is not live AI generation.

## Design decisions

- Small curated corpus and simple ranking instead of a separate vector database.
- Static frontend and serverless API to reduce deployment complexity.
- Three modes to distinguish public professional evidence from external web content.
- Recent session context rather than persistent conversation storage.
- Provider credentials kept outside the frontend and source control.

## Limitations

- Provider latency, quotas, cold starts and network failures affect availability.
- Search snippets are not independent verification. The model can misinterpret retrieved evidence or generate unsupported claims.
- Local fallback does not provide live web answers or full generative reasoning.
- The application does not implement real-time token streaming, voice or attachments.
- Rate-limit enforcement and cost caps need verification in each deployment. The test suite uses mocked providers.
- This portfolio is a personal engineering application, not a production-scale hiring platform or medical product.
