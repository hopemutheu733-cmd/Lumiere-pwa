# Lumiere — Progressive Web App (MVP)

A stylish, caring AI study buddy & focus companion designed for both **phone** and **laptop**—zero Python required.

## Quick Start (Local)
Open `index.html` in Chrome/Edge on your laptop, or host the folder for free on **GitHub Pages**, **Vercel**, or **Netlify** so you can install it directly to your phone's Home Screen.

## Next Step: Connect Live AI (Groq / OpenRouter)
Right now `app.js` uses smart local mode replies so you can demo the UI and gather feedback immediately with **$0 API cost**. When you're ready to connect live AI replies, add a single serverless endpoint (e.g., Cloudflare Worker or Vercel Function) that holds your Groq API key and replace `generateLocalReply()` in `app.js` with a `fetch()` call.
