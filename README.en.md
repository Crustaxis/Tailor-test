# Tailor-test · Custom Tests

[![CI](https://github.com/Crustaxis/Tailor-test/actions/workflows/ci.yml/badge.svg)](https://github.com/Crustaxis/Tailor-test/actions/workflows/ci.yml)
[![MIT License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![good first issues](https://img.shields.io/github/issues/Crustaxis/Tailor-test/good%20first%20issue?label=good%20first%20issues&color=7057ff)](https://github.com/Crustaxis/Tailor-test/labels/good%20first%20issue)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Up For Grabs](https://img.shields.io/badge/up--for--grabs-listed-blue)](https://up-for-grabs.net/#/filters?names=Tailor-test)

<p align="center"><img src="docs/img/demo.gif" alt="Demo of Tailor-test: example project, exam and results" width="300"></p>

**▶️ Try it now: [crustaxis.github.io/Tailor-test](https://crustaxis.github.io/Tailor-test/)** — no sign-up, on mobile or desktop.

**Tailor-test** is a free, open-source web app for preparing multiple-choice exams on any subject:
verbal, numerical and abstract reasoning, civil service exam syllabuses, school subjects, certifications…
Install it on your phone as an app (PWA), use it offline, and **no sign-up is needed**: your data stays
on your device.

> **Contributors wanted — no Spanish needed.** Code is in English (React 19 + TypeScript + Vite), issues have an
> English summary and PRs in English are welcome. Pick a
> [good first issue](https://github.com/Crustaxis/Tailor-test/labels/good%20first%20issue), comment
> *“I'll take it”*, fork and open a PR. I review within 1–2 days.

⭐ **Find this useful? Star the repository**: it helps more people discover it. · *Star the repo if you like it!*

## What you can do

![Screenshots: home, project, exam and results](docs/img/capturas.png)

- **Projects**: one for each exam or civil service selection process you are preparing for.
- **Topics** within each project, with study materials (notes, syllabus) and a question bank.
- **Multiple-choice questions** (2–6 options, one correct answer, optional explanation, images for figures or tables):
  - write them by hand,
  - import them from a JSON file,
  - **generate them with AI**: the app creates a prompt based on your materials; paste it into the AI tool you use
    (ChatGPT, Gemini, Claude… the free version works) and paste the response back.
- **Exam settings**: number of questions, duration, topics covered, penalty for wrong answers (−1/3, −1/4…),
  pass mark, and whether answers are reviewed at the end (mock exam) or immediately (learning mode).
- **Take exams** with a timer, flag questions you're unsure about, and save progress automatically.
- **Results** with a review of mistakes and explanations, plus a project-by-project **history**.
- **Backups** so you don't lose anything and can move your tests to another device.

## Get started developing

Requirement: [Node.js](https://nodejs.org) 22 or later.

```bash
npm install
npm run dev     # local server at http://localhost:5173
npm test        # unit tests
npm run build   # production build in dist/
```

Technical documentation:

- [Architecture and decisions](docs/ARQUITECTURA.md)
- [Question format (JSON)](docs/FORMATO-PREGUNTAS.md)
- [Roadmap](docs/ROADMAP.md)
- [How to contribute](CONTRIBUTING.md)

## Contributing

**We welcome contributors**, whether or not you code. First time contributing? Follow the
**[Your first contribution in 5 minutes](docs/PRIMERA-CONTRIBUCION.md)**: no installation needed.

Anyone can propose changes with a *fork* and a *pull request*, without asking permission. The
[Contribution guide](CONTRIBUTING.md) explains the steps, including how to contribute from your browser.

| If you know… | You can… | Start here |
|---|---|---|
| Programming (React/TypeScript) | Fix bugs and add features | [`good first issue`](https://github.com/Crustaxis/Tailor-test/labels/good%20first%20issue) |
| An exam subject | Write an original question bank | [`bancos/`](bancos/README.md) |
| Another language | Translate the interface or documentation | [`sin código`](https://github.com/Crustaxis/Tailor-test/labels/sin%20c%C3%B3digo) |
| Using the app | Report bugs or share ideas | [Open an issue](https://github.com/Crustaxis/Tailor-test/issues/new/choose) |

> 🇬🇧 *Anyone can contribute via fork + pull request, no invitation needed. Code identifiers are in English;
> UI and docs are in Spanish. Issues and PRs in English are welcome. Start with a
> [good first issue](https://github.com/Crustaxis/Tailor-test/labels/good%20first%20issue) — or ask anything in
> [Discussions](https://github.com/Crustaxis/Tailor-test/discussions).*

### Contributors

Thanks to everyone who has contributed!

- [@Crustaxis](https://github.com/Crustaxis) — author
- [@jjosec16](https://github.com/jjosec16) — real-time results ([#1](https://github.com/Crustaxis/Tailor-test/pull/1))
- [@jainkanika05](https://github.com/jainkanika05) — English README ([#31](https://github.com/Crustaxis/Tailor-test/pull/31))
- [@Pascalion-EX](https://github.com/Pascalion-EX) — “retry wrong answers only” button ([#41](https://github.com/Crustaxis/Tailor-test/pull/41))
- [@lhtakagi](https://github.com/lhtakagi) — polished English README and German README ([#42](https://github.com/Crustaxis/Tailor-test/pull/42))
- [@jeremyjpj0916](https://github.com/jeremyjpj0916) — AI prompt tests ([#45](https://github.com/Crustaxis/Tailor-test/pull/45))
- [@sarthakshetty94](https://github.com/sarthakshetty94) — exam accessibility ([#46](https://github.com/Crustaxis/Tailor-test/pull/46))
- [@MakaBaka67](https://github.com/MakaBaka67) — file name and shuffle tests ([#47](https://github.com/Crustaxis/Tailor-test/pull/47), [#63](https://github.com/Crustaxis/Tailor-test/pull/63))
- [@DankOMaster](https://github.com/DankOMaster) — “M” shortcut, saving time when the app is hidden, tests and `.editorconfig` ([#57](https://github.com/Crustaxis/Tailor-test/pull/57), [#58](https://github.com/Crustaxis/Tailor-test/pull/58), [#59](https://github.com/Crustaxis/Tailor-test/pull/59), [#60](https://github.com/Crustaxis/Tailor-test/pull/60), [#82](https://github.com/Crustaxis/Tailor-test/pull/82))
- [@Fr0styBox](https://github.com/Fr0styBox) — time limit and topic filter tests ([#61](https://github.com/Crustaxis/Tailor-test/pull/61))
- [@Michelle632](https://github.com/Michelle632) — question list accessibility and tests ([#76](https://github.com/Crustaxis/Tailor-test/pull/76), [#79](https://github.com/Crustaxis/Tailor-test/pull/79), [#80](https://github.com/Crustaxis/Tailor-test/pull/80))
- [@Enrilefty](https://github.com/Enrilefty) — Ctrl+C fix during exams and page name in the browser tab ([#77](https://github.com/Crustaxis/Tailor-test/pull/77), [#81](https://github.com/Crustaxis/Tailor-test/pull/81))
- [@sar-kaar](https://github.com/sar-kaar) — time per question tests ([#78](https://github.com/Crustaxis/Tailor-test/pull/78))

<!-- Al fusionar un PR de alguien nuevo, añade su línea aquí. -->

## License

[MIT](LICENSE): you are free to use, copy, modify and distribute Tailor-test.
