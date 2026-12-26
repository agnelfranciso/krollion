# Krollion

> **The unlimited deep-sea obscurity trivia game** — built by a student, inspired by [Krillion](https://krillion.io), with **no daily cooldowns, no ads, and no paywalls**.

**Live App:** [https://krollion.vercel.app](https://krollion.vercel.app)

---

## How It Works

Each dive gives you **7 broad, open-ended prompts** with **25 seconds** per prompt. Obvious answers keep you near the surface (`Plankton`), while rare, clever, and obscure answers sink you deeper into the ocean trench:

| Tier | Points | Depth | Meaning |
| :--- | :---: | :---: | :--- |
| **Plankton** | `+10` | `-100m` | The answer everyone blurts out |
| **Too Clever** | `+15` | `-150m` | The "clever" pick everyone thinks of |
| **Schooler** | `+30` | `-300m` | Solid — swims with the school |
| **Rare** | `+60` | `-600m` | Genuinely uncommon pull |
| **Deep Cut** | `+85` | `-850m` | Seriously deep cut |
| **One in a Krollion** | `+100` | `-1,000m` | Trench-level obscurity |

Every point sinks you **10 meters** (`700` points = `-7,000m` Hadal Trench floor).

---

## Features

- **Unlimited Play (`∞`)** — Play as many dives as you want with zero waiting.
- **48+ Curated Topics & Custom Themes** — Browse 8 categories (`Science & Space`, `Pop Culture`, `World & History`, `Nature & Animals`, `Food & Brands`, `Arts & Words`, `Games & Hobbies`, `Trending`) or type any custom topic.
- **Broad Multi-Angle Prompts** — Every dive mixes 7 distinct question styles and pre-generates a hidden **One in a Krollion** answer with trivia.
- **Universal AI Engine (15 Providers)**:
  - **Puter.js (Default · No API Key)** — Play immediately in the browser with zero API key required.
  - **11 Cloud AI Providers** — Bring your own key for Google Gemini, OpenAI, Anthropic Claude, Groq, OpenRouter, DeepSeek, Mistral, xAI Grok, Together AI, Fireworks AI, or Cerebras.
  - **Localhost & Custom Endpoints** — Connect Ollama, LM Studio, or any OpenAI-compatible local server.
  - **Per-Provider Key Vault & Automatic Fallback** — Keys stay isolated per provider in `localStorage`, and if one AI fails or hits a rate limit, Krollion automatically falls back to your next available AI.
- **Retro Deep-Sea UI & Audio** — CRT scanlines, animated ocean descent, unlockable pixel Dive Buddies, 8-bit Web Audio synth, Colorblind mode, Low-Power mode, and full mobile responsiveness.

---

## Privacy

Krollion is 100% client-side with no backend database or tracking. Your API keys, provider settings, dive logbook, and unlocked buddies are stored strictly in your browser's `localStorage`.

---

## Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

---

## Tech Stack

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4**
- **Puter.js** & **OpenAI / Gemini / Anthropic** browser-compatible REST clients
