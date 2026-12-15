# Gugan AI

**Beyond the résumé. Intelligence meets experience.**

An interactive professional portfolio by Gugan Loganathan. Explore technical projects, experience, research and work style through a conversational interface, compare job requirements with public professional evidence, or ask general questions supported by live web retrieval.

[Live application](https://guganloganathan.netlify.app/) · [LinkedIn](https://www.linkedin.com/in/guganl/) · [Alertra AI](https://alertra.ai/)

## Features

- Semantic retrieval over a curated professional knowledge base (RAG).
- Multi-turn conversational context and separate modes for professional questions, recruiter job-fit assessment and web exploration.
- Live web retrieval with linked supporting sources.
- Responsive light/dark interface, conversation starters and formatted answers.
- Server-side API credentials, input validation, fallback responses and automated tests.

## Architecture

```mermaid
flowchart TD
    UI[Browser interface] --> API[Netlify function /api/chat]
    API --> ROUTE[Request validation and routing]
    ROUTE -->|Portfolio or job fit| RAG[Semantic ranking of public knowledge]
    RAG --> EMB[Cloudflare BGE embeddings]
    ROUTE -->|World and Web| WEB[Tavily search]
    RAG --> GEN[Cloudflare Workers AI / Gemma 4]
    WEB --> GEN
    GEN --> OUT[Response and supporting sources]
    OUT --> UI
    RAG -. Retrieval or inference failure .-> FALL[Curated portfolio fallback]
    FALL --> UI
```

## Stack

| Layer | Technology |
| --- | --- |
| Interface | HTML, CSS, JavaScript |
| API | Node.js, Netlify Functions |
| Retrieval | BGE embeddings, cosine similarity, curated knowledge corpus |
| Generation | Google Gemma 4 via Cloudflare Workers AI |
| Web retrieval | Tavily |
| Tests | Node.js built-in test runner |

## Run locally

Prerequisites: Node.js 20 or newer (a supported LTS release is recommended), Git and the Netlify CLI for local function execution.

```sh
git clone https://github.com/gugan91/Gugan-AI.git
cd Gugan-AI
npm test
npx netlify-cli dev
```

Open the local URL printed by the CLI. The project is designed to keep live AI disabled by default. Without provider credentials, use the local portfolio preview; live generation and web search are unavailable.

To configure live services, create your own Cloudflare Workers AI and Tavily credentials and set these environment variables in your local `.env` (ignored by Git) or your own Netlify project's function environment. `.env.example` contains placeholders only.

| Variable | Purpose |
| --- | --- |
| `ENABLE_LIVE_AI` | `false` by default; set `true` only when ready |
| `CLOUDFLARE_ACCOUNT_ID` | Your Cloudflare account ID |
| `CLOUDFLARE_AI_TOKEN` | Dedicated Workers AI token |
| `TAVILY_API_KEY` | Web search key |

Do not commit credentials. Test a draft deployment and verify runtime rate limiting and provider spending limits before enabling a public instance. See [SECURITY.md](SECURITY.md).

This source distribution intentionally omits the owner's résumé, portrait and university logos. The original HTML references those files, so images or download links may be missing in a fresh clone until you supply authorized replacements or remove the references. The live portfolio contains the complete presentation. Replace the owner-specific metadata, content, contact details and sitemap before deploying a derivative under your own identity.

## Project structure

```text
public/                  Website and client-side assistant
src/knowledge.mjs        Public professional knowledge corpus
src/worker.mjs           Retrieval, generation and web orchestration
netlify/functions/       Serverless API adapter
tests/                   Automated adapter and worker tests
docs/                    Architecture and limitations
.env.example             Environment variable placeholders
```

## Testing and limitations

Run `npm test`. The release's existing suite contains 12 automated tests covering API behavior, retrieval, job-fit validation, web search handling and error conditions, with simulated providers. These tests are not a production availability benchmark or a comprehensive security audit. See [engineering notes](docs/architecture.md).

Model responses may be incomplete or incorrect; verify important claims and source dates. Job-fit assessment is informational, not an automated hiring decision. Alertra AI is a separate prototype, not a clinically validated service.

## Developer

Designed and developed by **Gugan Loganathan**, using third-party AI and hosting services. No open-source license is granted by this README; contact the author regarding reuse.
