🌍 [English](README.en.md) | [Deutsch](README.de.md)

# Tailor-test · Tests a medida

[![CI](https://github.com/Crustaxis/Tailor-test/actions/workflows/ci.yml/badge.svg)](https://github.com/Crustaxis/Tailor-test/actions/workflows/ci.yml)
[![Licencia MIT](https://img.shields.io/badge/licencia-MIT-green.svg)](LICENSE)
[![good first issues](https://img.shields.io/github/issues/Crustaxis/Tailor-test/good%20first%20issue?label=good%20first%20issues&color=7057ff)](https://github.com/Crustaxis/Tailor-test/labels/good%20first%20issue)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Up For Grabs](https://img.shields.io/badge/up--for--grabs-listed-blue)](https://up-for-grabs.net/#/filters?names=Tailor-test)

<p align="center"><img src="docs/img/demo.gif" alt="Demo de Tailor-test: proyecto de ejemplo, examen y resultados" width="300"></p>

**▶️ Pruébala ya: [crustaxis.github.io/Tailor-test](https://crustaxis.github.io/Tailor-test/)** — sin registro, desde el móvil o el ordenador.

**Tailor-test** es una app web libre y gratuita para preparar exámenes tipo test de cualquier materia:
razonamiento verbal, numérico y abstracto, temarios de oposiciones, asignaturas, certificaciones…
Se instala en el móvil como una app (PWA), funciona sin conexión y **no necesita registro**: tus datos se
quedan en tu dispositivo.

> 🇬🇧 **English** — Tailor-test is a free, open-source, installable web app (PWA) to practise multiple-choice
> exams on any subject. Organise projects and topics, add questions by hand, import them, or generate them with
> any AI chat, and take timed mock exams with custom scoring. Data stays on your device, no sign-up.
>
> **Contributors wanted — no Spanish needed.** Code is in English (React 19 + TypeScript + Vite), issues have an
> English summary and PRs in English are welcome. Pick a
> [good first issue](https://github.com/Crustaxis/Tailor-test/labels/good%20first%20issue), comment
> *“I'll take it”*, fork and open a PR. I review within 1–2 days.

⭐ **¿Te sirve? Dale una estrella al repositorio**: es lo que hace que más gente lo encuentre. · *Star the repo if you like it!*

## Qué puedes hacer

![Capturas: inicio, proyecto, examen y resultados](docs/img/capturas.png)

- **Proyectos**: uno por cada examen u oposición que prepares.
- **Temas** dentro de cada proyecto, con su material de estudio (apuntes, temario) y su banco de preguntas.
- **Preguntas tipo test** (2–6 opciones, una correcta, explicación opcional, imágenes para figuras o tablas):
  - escribiéndolas a mano,
  - importándolas desde un archivo JSON,
  - **generándolas con IA**: la app prepara el encargo a partir de tu material; lo pegas en la IA que uses
    (ChatGPT, Gemini, Claude… vale la versión gratuita) y pegas la respuesta de vuelta.
- **Tipos de examen**: número de preguntas, tiempo, temas que entran, penalización por fallo (−1/3, −1/4…),
  nota de corte, corrección al final (simulacro) o al momento (aprendizaje).
- **Hacer exámenes** con temporizador, preguntas marcadas como dudosas y guardado automático.
- **Resultados** con revisión de fallos y explicaciones, e **historial** por proyecto.
- **Copias de seguridad** para no perder nada y pasar tus tests a otro dispositivo.

## Empezar a desarrollar

Requisitos: [Node.js](https://nodejs.org) 22 o superior.

```bash
npm install
npm run dev        # servidor local en http://localhost:5173
npm test           # tests unitarios
npm run build      # versión de producción en dist/
```

Documentación técnica:

- [Arquitectura y decisiones](docs/ARQUITECTURA.md)
- [Formato de preguntas (JSON)](docs/FORMATO-PREGUNTAS.md)
- [Hoja de ruta](docs/ROADMAP.md)
- [Cómo contribuir](CONTRIBUTING.md)

## Contribuir · Contributing

**Se buscan manos**, programes o no. ¿Es tu primera vez? Sigue la
**[guía de tu primera contribución en 5 minutos](docs/PRIMERA-CONTRIBUCION.md)**: sin instalar nada.

Cualquiera puede proponer cambios con un *fork* y un *pull request*, sin
pedir permiso: la [guía de contribución](CONTRIBUTING.md) lo explica paso a paso, también desde el navegador.

| Si sabes… | Puedes… | Empieza aquí |
|---|---|---|
| Programar (React/TypeScript) | Arreglar errores y añadir funciones | [`good first issue`](https://github.com/Crustaxis/Tailor-test/labels/good%20first%20issue) |
| Una materia de examen | Escribir un banco de preguntas originales | [`bancos/`](bancos/README.md) |
| Otro idioma | Traducir la interfaz o la documentación | [`sin código`](https://github.com/Crustaxis/Tailor-test/labels/sin%20c%C3%B3digo) |
| Usar la app | Contar errores o ideas | [Abrir un issue](https://github.com/Crustaxis/Tailor-test/issues/new/choose) |

> 🇬🇧 *Anyone can contribute via fork + pull request, no invitation needed. Code identifiers are in English;
> UI and docs are in Spanish. Issues and PRs in English are welcome. Start with a
> [good first issue](https://github.com/Crustaxis/Tailor-test/labels/good%20first%20issue) — or ask anything in
> [Discussions](https://github.com/Crustaxis/Tailor-test/discussions).*

### Contribuidores

¡Gracias a todas las personas que han aportado!

- [@Crustaxis](https://github.com/Crustaxis) — autor
- [@jjosec16](https://github.com/jjosec16) — tiempo real en los resultados ([#1](https://github.com/Crustaxis/Tailor-test/pull/1))
- [@jainkanika05](https://github.com/jainkanika05) — README en inglés ([#31](https://github.com/Crustaxis/Tailor-test/pull/31))
- [@Pascalion-EX](https://github.com/Pascalion-EX) — botón «Repetir solo las falladas» ([#41](https://github.com/Crustaxis/Tailor-test/pull/41))
- [@lhtakagi](https://github.com/lhtakagi) — README en inglés pulido y README en alemán ([#42](https://github.com/Crustaxis/Tailor-test/pull/42))
- [@jeremyjpj0916](https://github.com/jeremyjpj0916) — tests del prompt de IA ([#45](https://github.com/Crustaxis/Tailor-test/pull/45))
- [@sarthakshetty94](https://github.com/sarthakshetty94) — accesibilidad del examen ([#46](https://github.com/Crustaxis/Tailor-test/pull/46))
- [@MakaBaka67](https://github.com/MakaBaka67) — tests de los nombres de archivo y del barajado ([#47](https://github.com/Crustaxis/Tailor-test/pull/47), [#63](https://github.com/Crustaxis/Tailor-test/pull/63))
- [@DankOMaster](https://github.com/DankOMaster) — atajo «M», guardado del tiempo al ocultar la app, tests y `.editorconfig` ([#57](https://github.com/Crustaxis/Tailor-test/pull/57), [#58](https://github.com/Crustaxis/Tailor-test/pull/58), [#59](https://github.com/Crustaxis/Tailor-test/pull/59), [#60](https://github.com/Crustaxis/Tailor-test/pull/60), [#82](https://github.com/Crustaxis/Tailor-test/pull/82))
- [@Fr0styBox](https://github.com/Fr0styBox) — tests del límite de tiempo y del filtro por temas ([#61](https://github.com/Crustaxis/Tailor-test/pull/61))
- [@Michelle632](https://github.com/Michelle632) — accesibilidad de la lista de preguntas y tests ([#76](https://github.com/Crustaxis/Tailor-test/pull/76), [#79](https://github.com/Crustaxis/Tailor-test/pull/79), [#80](https://github.com/Crustaxis/Tailor-test/pull/80))
- [@Enrilefty](https://github.com/Enrilefty) — arreglo de Ctrl+C en el examen y nombre de la página en la pestaña ([#77](https://github.com/Crustaxis/Tailor-test/pull/77), [#81](https://github.com/Crustaxis/Tailor-test/pull/81))
- [@sar-kaar](https://github.com/sar-kaar) — tests del tiempo por pregunta ([#78](https://github.com/Crustaxis/Tailor-test/pull/78))

<!-- Al fusionar un PR de alguien nuevo, añade su línea aquí. -->

## Licencia

[MIT](LICENSE): puedes usar, copiar, modificar y distribuir Tailor-test libremente.
