# TextMind AI — Interactive NLP Workbench

TextMind AI is a browser-based Natural Language Processing project that turns a paragraph into an interactive language-analysis workspace. It is designed as a practical learning and portfolio project with a responsive interface and six hands-on tools.

## Live demo
After enabling GitHub Pages, the app will be available at:
https://rayaansyed.github.io/NLP-Project-/

## Features
- **Sentiment analysis:** dictionary-based positive/negative polarity estimate.
- **Keyword extraction:** frequency-ranked terms after stop-word filtering.
- **Extractive summarization:** selects representative sentences from the source text.
- **Named entity hints:** pattern-based detection for emails, URLs, dates, money and selected organization/person-like names.
- **Readability:** word, character, sentence and estimated Flesch readability statistics.
- **Text similarity:** cosine similarity over term-frequency vectors.

## Tech stack
HTML5 · CSS3 · Vanilla JavaScript · Statistical NLP techniques

## Run locally
No build step or package installation is required.

1. Clone this repository.
2. Open `index.html` in a modern browser.

Or run a local server from the project directory:
```bash
python -m http.server 8000
```
Then visit http://localhost:8000.

## Deploy with GitHub Pages
1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. The workflow in `.github/workflows/deploy.yml` deploys the site when changes are pushed to `main`.
4. After the workflow succeeds, open https://rayaansyed.github.io/NLP-Project-/.

## Methodology and limitations
This project intentionally uses transparent, lightweight algorithms that run locally in the browser. Sentiment is based on a small word lexicon; summaries are extractive; entity recognition uses regular expressions; and similarity compares term-frequency vectors. These are useful demonstrations of NLP concepts, not substitutes for trained transformer models or production NLP pipelines. The readability calculation is an English-language approximation.

## Privacy
Text is processed in the browser. The project does not send submitted text to a server or store it remotely.

## Author
Syed Mohammed Rayaan


## Deployment status
GitHub Pages is configured to be enabled by the deployment workflow. Every push to `main` triggers a fresh deployment.
