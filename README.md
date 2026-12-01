# Practical 2 — Live text preview

A responsive page that updates a preview card as the user types. Built for Intelligent Web Designing (01AL0501), Experiment 2.

## What it does

- Captures name, role, a short message and a card-accent choice.
- Updates the preview heading, role line and paragraph on every `input` event.
- Validates the fields immediately and shows short error messages.
- Resets the form to the starting values.
- Adapts from a two-column desktop layout to a single column on a narrow screen.
- Remembers the dark or light theme in `localStorage`.

The page is a static laboratory exercise. It does not collect or send personal data.

## Run locally

```bash
cd exp2_dynamic_ui
python3 -m http.server 8722
```

Open http://127.0.0.1:8722/

## GitHub Pages

Hosting on GitHub Pages is prepared (static files only) and has not been published yet. The live URL is to be published.

## Stack

HTML5, CSS3 and vanilla JavaScript (ES6). No build step and no frontend framework.
