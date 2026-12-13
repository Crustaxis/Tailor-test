# Tailor-test · Custom Tests

[![CI](https://github.com/Crustaxis/Tailor-test/actions/workflows/ci.yml/badge.svg)](https://github.com/Crustaxis/Tailor-test/actions/workflows/ci.yml)
[![Licencia MIT](https://img.shields.io/badge/licencia-MIT-green.svg)](LICENSE)
[![good first issues](https://img.shields.io/github/issues/Crustaxis/Tailor-test/good%20first%20issue?label=good%20first%20issues&color=7057ff)](https://github.com/Crustaxis/Tailor-test/labels/good%20first%20issue)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Up For Grabs](https://img.shields.io/badge/up--for--grabs-listed-blue)](https://up-for-grabs.net/#/filters?names=Tailor-test)

<p align="center"><img src="docs/img/demo.gif" alt="Demo de Tailor-test: proyecto de ejemplo, examen y resultados" width="300"></p>

**▶️ Try it now: [crustaxis.github.io/Tailor-test](https://crustaxis.github.io/Tailor-test/)** — no sign-up, on mobile or desktop.

**Tailor-test** is a free, open-source web app for preparing multiple-choice exams on any subject:
verbal, numerical and abstract reasoning, civil service exam syllabuses, school subjects, certifications…
Install it on your phone as an app (PWA), use it offline, and **no sign-up is needed**: your data stays
on your device.

> 🇬🇧 **English** — Tailor-test is a free, open-source, installable web app (PWA) to practise multiple-choice
> exams on any subject. Organise projects and topics, add questions by hand, import them, or generate them with
> any AI chat, and take timed mock exams with custom scoring. Data stays on your device, no sign-up.
>
> **Contributors wanted — no Spanish needed.** Code is in English (React 19 + TypeScript + Vite), issues have an
> English summary and PRs in English are welcome. Pick a
> [good first issue](https://github.com/Crustaxis/Tailor-test/labels/good%20first%20issue), comment
> *“I'll take it”*, fork and open a PR. I review within 1–2 days.

⭐ **Find this useful? Star the repository**: it helps more people discover it. · *Star the repo if you like it!*

## What you can do

![Capturas: inicio, proyecto, examen y resultados](docs/img/capturas.png)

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
npm run dev        # servidor local en http://localhost:5173
npm test           # tests unitarios
npm run build      # versión de producción en dist/
```

Technical documentation:

- [Arquitectura y decisiones](docs/ARQUITECTURA.md)
- [Formato de preguntas (JSON)](docs/FORMATO-PREGUNTAS.md)
- [Hoja de ruta](docs/ROADMAP.md)
- [Cómo contribuir](CONTRIBUTING.md)

## Contributing

**We welcome contributors**, whether or not you code. First time contributing? Follow the
**[guía de tu primera contribución en 5 minutos](docs/PRIMERA-CONTRIBUCION.md)**: no installation needed.

Anyone can propose changes with a *fork* and a *pull request*, without asking permission. The
[guía de contribución](CONTRIBUTING.md) explains the steps, including how to contribute from your browser.

| If you know… | You can… | Start here |
|---|---|---|
| Programming (React/TypeScript) | Fix bugs and add features | [`good first issue`](https://github.com/Crustaxis/Tailor-test/labels/good%20first%20issue) |
| An exam subject | Write an original question bank | [`bancos/`](bancos/README.md) |
| Another language | Translate the interface or documentation | [`sin código`](https://github.com/Crustaxis/Tailor-test/labels/sin%20c%C3%B3digo) |
| Using the app | Report bugs or share ideas | [Abrir un issue](https://github.com/Crustaxis/Tailor-test/issues/new/choose) |

> 🇬🇧 *Anyone can contribute via fork + pull request, no invitation needed. Code identifiers are in English;
> UI and docs are in Spanish. Issues and PRs in English are welcome. Start with a
> [good first issue](https://github.com/Crustaxis/Tailor-test/labels/good%20first%20issue) — or ask anything in
> [Discussions](https://github.com/Crustaxis/Tailor-test/discussions).*

### Contributors

Thanks to everyone who has contributed!

- [@Crustaxis](https://github.com/Crustaxis) — author
- [@jjosec16](https://github.com/jjosec16) — real-time results ([#1](https://github.com/Crustaxis/Tailor-test/pull/1))
- [@jainkanika05](https://github.com/jainkanika05) — English README ([#31](https://github.com/Crustaxis/Tailor-test/pull/31))

<!-- Al fusionar un PR de alguien nuevo, añade su línea aquí. -->

## License

[MIT](LICENSE): you are free to use, copy, modify and distribute Tailor-test.