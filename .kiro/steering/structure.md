---
inclusion: always
---

# Project Structure

```
expense-app/
├── index.html         # single page, all markup
├── css/
│   └── style.css       # only one CSS file allowed
├── js/
│   └── script.js        # only one JS file allowed
└── .kiro/
    ├── steering/         # this file, tech.md, product.md
    └── specs/
        └── expense-budget-visualizer/
            ├── requirements.md
            ├── design.md
            └── tasks.md
```

Rules:
- Keep exactly one CSS file inside `css/` and one JS file inside `js/`.
- No build tools, bundlers, or package.json required — plain static files.
- `index.html` sits at the project root so GitHub Pages can serve it
  directly from the repo root.
