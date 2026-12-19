# Bora Yeim · Portfolio

[Visit my portfolio](https://yeimbora-project.vercel.app/) · [View my CV (PDF)](public/Yeim-Bora-CV.pdf)

I’m Bora, a full-stack developer, cybersecurity researcher, and designer. This site brings together my web projects, FiveM server work, and design experiments. The blog includes motion graphics I made in Adobe After Effects.

I built the site with **React, TypeScript, and Vite**. Canvas animations draw the aurora and stars, and the site respects your device’s reduced motion preference.

## Explore with the keyboard

Press <kbd>Ctrl</kbd> + <kbd>K</kbd> or <kbd>⌘</kbd> + <kbd>K</kbd> to open the command palette. Type `work` to jump to projects or `email` to open your mail app. Use the arrow keys to select a result, <kbd>Enter</kbd> to run it, and <kbd>Esc</kbd> to close the palette.

## Run locally

Use Node.js 22.12 or later with npm. Node.js 20.x also works from version 20.19 onward.

```bash
git clone https://github.com/borayeim-blip/Borayeim.git
cd Borayeim
npm ci
npm run dev
```

Open the URL Vite prints in the terminal, usually [localhost:5173](http://localhost:5173/).

To preview the production site, run `npm run build` to check types and generate `dist/`, then run `npm run preview`.

## Update the portfolio

| What to change | Where to edit |
| --- | --- |
| Intro, portrait, and CV link | [Hero.tsx](src/components/Hero.tsx) |
| Projects, skills, blog posts, and Spotify selection | [data.ts](src/data.ts) |
| Navigation and social links | [links.ts](src/links.ts) |
| Images, icons, and CV file | [public/](public/) |
| Layout, colors, and animations | [src/styles/](src/styles/) |

## Configure the contact form

The [contact form](src/components/Contact.tsx) uses EmailJS and defaults to my account. If you fork the site, copy [.env.example](.env.example) to `.env` and replace all three values before sending a test message.

| Variable | EmailJS value |
| --- | --- |
| `VITE_EMAILJS_SERVICE` | Service ID |
| `VITE_EMAILJS_TEMPLATE` | Template ID |
| `VITE_EMAILJS_KEY` | Public key |

Use `from_name`, `from_email`, `from_phone`, and `message` in your email template. Restart Vite after changing `.env`. Values prefixed with `VITE_` are visible in the browser, so keep private keys out of these fields.
