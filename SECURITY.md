# Security and privacy

## Reporting concerns

Please report suspected security issues privately via [LinkedIn](https://www.linkedin.com/in/guganl/). Do not include live credentials, confidential data or sensitive exploit details in public issues.

## Deployment considerations

- Keep tokens in server-side environment variables. Use dedicated, least-privilege credentials and rotate them if exposed.
- Enable live AI only after reviewing provider quotas and billing. The configured Netlify native rule is intended to limit requests; confirm actual enforcement in your deployment. Per-IP limits are not an account-wide cost cap.
- A successful health check indicates configuration presence, not provider availability.
- Treat user text, job descriptions, model output and search snippets as untrusted data. Prompt safeguards are not a guarantee against prompt injection.
- Keep only approved public professional information in the corpus and browser fallback. Do not publish employer-proprietary material.
- Requests can be processed by Netlify, Cloudflare Workers AI and Tavily for web retrieval. The application does not implement persistent chat storage; infrastructure/provider retention policies may apply.
- Do not submit confidential information. AI outputs can be incorrect; verify important claims and sources.

The automated tests cover selected behaviors but do not constitute an independent security audit or guarantee of compliance.
