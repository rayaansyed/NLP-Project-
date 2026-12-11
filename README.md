# TextMind AI — Language Intelligence Studio
**Live site:** https://rayaansyed.github.io/NLP-Project-/

A responsive red, warm-brown and gold interactive NLP learning workbench.

## Features
- Sentiment polarity estimation (small dictionary-based lexicon)
- Frequency-ranked keyword extraction
- Extractive sentence summarization
- Pattern-based entity hints (emails, URLs, dates, money and selected names/organizations)
- Readability metrics and estimated Flesch score
- Cosine similarity over term-frequency vectors
- Repeated bigram and trigram phrase finder
- Sample texts, live word/character counts, clipboard paste, report copy and TXT export
- Recent text excerpts saved locally in browser storage
- Dedicated Workspace, NLP Guide and About pages; responsive UI and custom SVG logo

## Project structure
```
index.html
guide.html
about.html
assets/styles.css
assets/app.js
assets/logo.svg
.github/workflows/deploy.yml
```

## Run locally
`python -m http.server 8000` then open http://localhost:8000.

## Methods and limitations
This is an educational browser-side demonstration, not a trained transformer application. Sentiment uses a small lexicon; summary is extractive; entity detection is pattern-based; readability uses an approximate syllable heuristic; similarity compares term-frequency vectors. These methods may miss context, sarcasm, negation and complex entities.

## Privacy
Analysis runs locally. Recent excerpts are stored in localStorage on the device; text is not uploaded to a server.

## AI Intelligence mode (requires setup)
The AI tab calls the OpenAI Responses API through a separate Cloudflare Worker. The browser never receives the OpenAI API key.

### Deploy the API Worker
1. Create an OpenAI API key in the OpenAI developer platform. API usage may be billed separately from a ChatGPT subscription.
2. Create a Cloudflare account and open Workers & Pages.
3. Create a Worker named `textmind-ai-api`, then deploy the contents of `worker/src/index.js` (or connect this repository and use `worker/wrangler.toml` with Wrangler).
4. In Worker Settings → Variables and Secrets, add an encrypted **Secret** named `OPENAI_API_KEY`.
5. Keep `OPENAI_MODEL` as a non-secret variable if you want to change the default model. The Worker defaults to `gpt-4.1-mini`; change `OPENAI_MODEL` only to a model enabled for your API project.
6. Deploy the Worker, copy its HTTPS URL, open the TextMind AI tab, paste the Worker URL and save it.

The Worker allows the published GitHub Pages origin and localhost development origins. It limits input size and output tokens and exposes only the supported text-analysis modes. Configure Cloudflare rate limiting before sharing the endpoint publicly; CORS is not authentication and does not prevent direct HTTP clients from calling a public Worker.

### AI modes
Deep analysis, contextual sentiment, abstractive summary, entities and relationships, intent/topic analysis, writing improvement and ask-your-text Q&A.

### Security
Never paste an OpenAI API key into the website, browser storage, GitHub files, or a public issue. Store it only as the Cloudflare Worker encrypted Secret. Do not commit local `.dev.vars` files.


Latest AI mode source update: secure API proxy and browser integration are included in this repository.
