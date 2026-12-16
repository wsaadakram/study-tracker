# Study Tracker
A to-do app for students: add tasks, tick them off, and see your progress. Tasks are saved in your browser.

## Pipeline
1. Code is pushed to the `main` branch on GitHub.
2. GitHub Actions runs the tests (`.github/workflows/ci.yml`).
3. Vercel, connected to the repository, deploys the new version to the live site.

## Run locally
    npm test
    npx serve .
