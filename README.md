# 21st Vault — Local UI Component Registry

A fast, local-first **21st.dev-style** component & section vault built with **Vite + React + TypeScript + Tailwind CSS v4 + Framer Motion**.

## Quick Start

```bash
npm install
npm run dev
```

## How to Add a New Component / Section (2 Steps)

1. **Create your component file** inside `src/registry/components/<your-slug>.tsx` (self-contained React + Tailwind component).
2. **Register it** in `src/registry/index.ts` by importing both the component and its raw source (`?raw`):

```ts
import MySection from './components/my-section'
import mySectionCode from './components/my-section.tsx?raw'
```

Then append an entry to `REGISTRY` with its `id`, `name`, `category`, `source`, `tags`, `dependencies`, `component`, and `code`.

The live preview, responsive inspector (Desktop/Tablet/Mobile), dark/light canvas toggle, search (`Cmd+K`), and copyable TSX code all update automatically!

# presto21st
