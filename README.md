# Damian Valencia, portfolio

Published at https://vision1224.github.io/ through GitHub Pages.

A static site with no build step and no third-party requests from the page itself, apart from the chat.

- `index.html`, `site.css`: content and layout.
- `motion.js`, `site.js`: animations and the copy-email button. The page reads fine without them.
- `demos.js`, `py/`: three of my tools running in the browser with Pyodide (see `py/NOTICE.txt`). Sample secrets are made up.
- `chat.js`: "Ask about me", answered by a small Cloudflare Worker from the text of this page.
- `recovery.mp4`: a recorded run of [Data Integration Patterns](https://github.com/Vision1224/data-integration-patterns) on synthetic data.

Preview with `python -m http.server 8000` and open http://localhost:8000.

MIT, see LICENSE. Fonts and Pyodide keep their own licenses.
