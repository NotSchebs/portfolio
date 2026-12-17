# Sébastien Bagdasarianz · Portfolio

My personal portfolio site. I'm a Data Science & AI student at FHNW, and the site shows my experience, projects and skills.

## Stack

- [Astro](https://astro.build), static output
- Plain CSS, no UI framework
- Light and dark mode, saved in the browser

## Pages

| Page | What's on it |
|---|---|
| Home | Intro, what I'm building now, how I got here |
| About | Background, languages, BJJ |
| Experience | Work, army and education |
| Projects | Current, finished and planned projects |
| Skills | Technical skills, soft skills, certifications |
| Contact | LinkedIn and GitHub |

## Run it locally

Needs Node.js 18.20 or newer.

```bash
npm install
npm run dev      # live preview at http://localhost:4321
npm run build    # static site in dist/
```

## Project layout

```
src/pages/       one file per page
src/components/  reusable cards and the belt timeline
src/data/site.ts content for projects, skills and experience
src/styles/      global styles
public/img/      images
```
