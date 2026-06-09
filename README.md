# Threat Labs Case Study Site

This repository contains the final project presentation website for **Threat Labs**.

This site is not the Threat Labs product itself. It is a case study site that explains what Threat Labs is, why it was made, how it was developed, what research supported it, and what I learned from the process.

## What is Threat Labs?

Threat Labs is a cybersecurity education website. It teaches everyday internet users basic online safety habits so they can make safer choices online.

The live Threat Labs site includes pages about:

- Threats
- Phishing
- Network and Data
- Passwords
- Two-Factor Authentication
- Review

It also uses a skill-level idea so cybersecurity topics can be explained for kids, entry-level users, and enthusiasts.

## Why this case study exists

This case study was created for DESN 374 / AI+Design. Its purpose is to document the project as more than a finished website.

It explains:

- The project idea
- The research question
- The design and development process
- The experiments that worked or failed
- The final product outcome
- How AI helped shape the project
- What I learned from building it

The goal is to show the thinking behind Threat Labs, not just the final screen.

## Links

- Live Threat Labs site: https://threatlabs.vercel.app/
- Threat Labs repository: https://github.com/TheMustyCow/Threatlabs

## Built with

- React
- Vite
- CSS
- Lucide React icons

## Run locally

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Screenshots

Product screenshots are stored in `public/screenshots/`.

Current screenshots used by the site:

- `threatLabsHome.png`
- `phishing.png`
- `vercelDeploy.png`

The screenshot content is managed in `src/App.jsx` in the `screenshotSlots` array.

## Deployment

This site is intended for Vercel.

Recommended settings:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

![](/public/screenshots/readme/main.png)