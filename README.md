# README Studio

![Status](https://img.shields.io/badge/status-Live-brightgreen) ![Version](https://img.shields.io/badge/version-v1.3.0-indigo) ![License](https://img.shields.io/badge/license-MIT-lightgrey)

A **100% client-side** English `README.md` and portfolio **Case Study** generator for developers. Write your project story, insert and reorder screenshots inline, preview in GitHub style, and export clean Markdown in seconds—no backend, no database, and no login required.

[Live Demo](https://YOUR_VERCEL_URL.vercel.app) • [Source Code](https://github.com/YOUR_USERNAME/readme-studio)

---

## Why I Built This

Many developers build solid projects but struggle to write clean, well-structured English documentation and case studies for GitHub or LinkedIn. **README Studio** streamlines that workflow into a single split-screen workspace so every repository can ship with clear, portfolio-ready documentation.

## Key Features (`v1.3.0`)

- **Split-Screen Live Workspace:** Edit on the left and preview immediately on the right with a mobile-friendly **Edit Form / Live Preview** switcher.
- **3 Output Modes:**
  - **Preview:** Rendered GitHub-style Markdown inside a clean document window.
  - **Raw `.md`:** Ready-to-copy Markdown source code.
  - **Case Study:** Short English narrative formatted for LinkedIn or portfolio pages.
- **Inline Photos with Drag-and-Drop (Section 02):** Click the `+` button in the top-right corner of **Story & Engineering Highlights** to insert screenshots via local upload or image URL, then drag them (or use `↑` / `↓`) directly above any story field. Uploaded images stay clean in Markdown using `./assets/filename`.
- **Light & Dark Mode:** Persistent theme toggle in the header powered by Tailwind CSS v4.
- **LocalStorage Auto-Save:** Drafts and theme preferences are saved automatically in the browser.
- **One-Click Actions:** Includes **Copy**, **Download `README.md`**, **Load Example** (showcasing an open-source mobile finance app), and **Reset**.
- **Built-in Patch Notes:** Accessible from the top header and the version badge in the footer.

## Tech Stack

`React` · `Vite` · `Tailwind CSS v4` · `Lucide React` · `react-markdown`

## Project Structure

```text
readme-studio/
├── index.html
├── vite.config.js
├── src/
│   ├── components/
│   │   ├── Header.jsx            # Brand bar, Patch Notes, Example, Reset & Theme toggle
│   │   ├── FormPanel.jsx         # Sections 01–03 + Section 02 inline image drag-and-drop
│   │   ├── PreviewPanel.jsx      # Window chrome, Preview / Raw .md / Case Study tabs
│   │   └── PatchNotesModal.jsx   # Version history & changelog modal
│   ├── utils/
│   │   └── templates.js          # APP_VERSION, PATCH_NOTES, EXAMPLE_DATA & generators
│   ├── App.jsx                   # State, localStorage sync & responsive layout
│   ├── index.css                 # Tailwind v4 theme, dot-grid & scrollbars
│   └── main.jsx
├── LICENSE
└── README.md
```

## Getting Started

```bash
git clone [https://github.com/YOUR_USERNAME/readme-studio.git](https://github.com/YOUR_USERNAME/readme-studio.git)
cd readme-studio
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Changelog Highlights

- **v1.3.0:** Added persistent Light / Dark Mode toggle and major studio UI overhaul.
- **v1.2.0:** Upgraded showcase example data, added Patch Notes modal, and added bottom version footer.
- **v1.1.0:** Added inline image insertion (`+` button) and drag-and-drop ordering in Section 02.
- **v1.0.0:** Initial launch of README Studio.

## Planned Improvements (v1.4.0+)

- Export `.zip` bundle (`README.md` + `assets/` folder)
- README Readiness Score checklist
- Built-in `LICENSE` file generator
- Multi-draft support in `localStorage`

## License

This project is open-source and licensed under the **MIT License** — Copyright (c) 2026 [YOUR_NAME]. See the [LICENSE](LICENSE) file for details.
