@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg: #0e1116;
  --panel: #161b22;
  --panel-2: #1c232c;
  --border: #2a323d;
  --ink: #e6edf3;
  --muted: #8b97a6;
  --accent: #f5a623;     /* amber — the one bold color */
  --green: #3fb950;
  --red: #d8694f;
}

* { box-sizing: border-box; }

html, body {
  padding: 0;
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}

.mono {
  font-family: ui-monospace, "SF Mono", "JetBrains Mono", Menlo, monospace;
}

::selection { background: var(--accent); color: #0e1116; }

input::placeholder { color: var(--muted); }

button:focus-visible,
input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  * { transition: none !important; animation: none !important; }
}
