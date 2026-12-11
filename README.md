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
