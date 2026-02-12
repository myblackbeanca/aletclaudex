# AGENTS.md -- aletclaudex Terminal Website

Agent guide for `/Users/aletviegas/Documents/opencode26/aletclaudex/`.
Use this file as the operating contract for coding agents working on this project.

## Project Identity

- **Site**: aletviegas.com -- personal website of Alet Viegas
- **Tagline**: "New York Based Futurist & Tech Entrepreneur"
- **Aesthetic**: Terminal-emulator with CRT scanline effects, ASCII art, command-driven UX
- **Scripture Reference**: Genesis 4:23 (displayed in terminal header)
- **Serve locally**: `python3 -m http.server 8888` from this directory

## Tech Stack

| Category            | Details                                                                            |
|---------------------|------------------------------------------------------------------------------------|
| **Language**        | JavaScript (ES6+), CSS3, HTML5                                                     |
| **Framework**       | None -- vanilla JS with module pattern IIFEs                                       |
| **CSS**             | Custom properties (variables), media queries, pseudo-elements, keyframe animations |
| **Fonts**           | JetBrains Mono + Fira Code (Google Fonts CDN)                                      |
| **Markdown**        | Marked.js (CDN, loaded but unused -- custom regex renderer active)                 |
| **Architecture**    | 4 global modules: `FileSystem`, `BlogSystem`, `AIChat`, terminal IIFE              |
| **State**           | In-memory JS objects + `localStorage` (planned, not yet wired)                     |
| **Build**           | None -- zero tooling, edit-and-refresh                                             |
| **Package Manager** | None                                                                               |
| **Bundler**         | None                                                                               |
| **Transpiler**      | None                                                                               |
| **Linter**          | None                                                                               |
| **Tests**           | None (browser console manual testing)                                              |
| **Server (dev)**    | `python3 -m http.server 8888`                                                      |
| **Deployment**      | Any static host (Netlify, Vercel, GitHub Pages, S3, Cloudflare Pages)              |
| **SEO**             | Meta tags, OG/Twitter cards, JSON-LD structured data (Person schema)               |
| **Anti-bot**        | Honeypot HTML links, command velocity detection, agent pattern matching             |
| **Responsive**      | CSS media queries at 768px and 480px breakpoints                                   |
| **Accessibility**   | `aria-label` on input, `<noscript>` fallback, keyboard navigation                 |
| **Browser Support** | Modern browsers (ES6 required -- Chrome, Firefox, Safari, Edge)                    |

**Totals:** 7 files, ~2,800 lines, 0 npm dependencies, 0 build steps, 2 CDN resources (Google Fonts, Marked.js)

## Project Structure

```
aletclaudex/
├── AGENTS.md              <-- YOU ARE HERE (agent instructions)
├── index.html             <-- Single HTML entry point, boot screen + terminal shell
├── css/
│   └── terminal.css       <-- All styling: CRT effects, themes, responsive, print
├── js/
│   ├── filesystem.js      <-- Virtual Unix filesystem (ls, cd, cat, find, grep, tree)
│   ├── blog.js            <-- Blog engine: posts, categories, tags, search, rendering
│   ├── ai-chat.js         <-- Rule-based AI assistant + anti-bot detection
│   └── terminal.js        <-- Main engine: boot sequence, command parser, UI, state
├── assets/
│   ├── ascii/             <-- (empty) ASCII art assets
│   │   └── logos/         <-- (empty) logo variations
│   └── posts/             <-- (empty) future external blog post files
│       ├── 2025/
│       └── categories/
└── content/               <-- (empty) future content directory
```

### Load Order (critical)
Scripts must load in this exact order in `index.html`:
1. `js/filesystem.js` -- defines `FileSystem` global
2. `js/blog.js` -- defines `BlogSystem` global, depends on `FileSystem.addFile()`
3. `js/ai-chat.js` -- defines `AIChat` global
4. `js/terminal.js` -- IIFE that consumes all three globals, runs boot sequence

### External CDN Dependencies
- **Marked.js** (`https://cdn.jsdelivr.net/npm/marked/marked.min.js`) -- loaded but not yet actively used; intended for future rich markdown rendering
- **Google Fonts**: JetBrains Mono + Fira Code

## File-by-File Reference

### index.html (116 lines)
- SEO meta tags (OG, Twitter, structured data for Person schema)
- Anti-bot honeypot div (`.hp-trap`) with fake admin/login/API links
- Boot screen (`#boot-screen` > `#boot-text`)
- Terminal container (`#terminal-container`) with:
  - Header bar: traffic light dots, title "Genesis 4:23", CRT/THM/SND buttons
  - Body: `#output` div + `#input-line` with prompt, input, blinking cursor
  - Mobile command bar: help, about, blog, projects, contact buttons
- `<noscript>` fallback with basic contact info

### css/terminal.css (502 lines)
- **CSS Variables** (`:root`): `--fg`, `--bg`, `--accent`, `--error`, `--success`, `--info`, `--link`, etc.
- **4 Themes**: amber (default), green, blue, white -- applied via body class
- **CRT Effect**: `.crt` class adds scanlines + vignette via `::before`/`::after` pseudo-elements
- **Output classes**: `.line-cmd`, `.line-info`, `.line-dim`, `.line-error`, `.line-success`, `.line-accent`, `.line-link`, `.line-ascii`, `.line-heading`, `.line-blog-title`, `.line-blog-meta`, `.line-blog-body`, `.line-table-header`, `.line-table-row`, `.line-divider`, `.line-ai`, `.line-ai-prompt`
- **Animations**: `blink`, `fadeOut`, `typeIn`, `glitch`
- **Responsive**: 768px (mobile bar visible, controls hidden), 480px (smaller font)
- **Print**: strips UI chrome, white background

### js/filesystem.js (468 lines)
- **Module pattern**: `const FileSystem = (() => { ... })();`
- **Virtual tree**: rooted at `/` with `/home/alet/`, `/etc/`, `/var/log/`
- **Content files** under `/home/alet/`:
  - `about.txt` -- full bio (name, location, company, projects, contact)
  - `resume.txt` -- experience, philosophy, focus areas
  - `links.txt` -- all MINY URLs
  - `.secrets` -- hidden easter egg file
  - `projects/` directory with: `miny-vinyl.txt`, `fair-play.txt`, `quantum-mixtape.txt`, `miny-pods.txt`, `sacred-collection.txt`
  - `blog/` directory -- populated dynamically by `BlogSystem.seedPosts()`
- **Exported API**: `ls`, `cd`, `cat`, `pwd`, `getPromptPath`, `addFile`, `find`, `grep`, `printTree`, `resolvePath`, `getNode`, `TYPE`
- **Path resolution**: supports `.`, `..`, `~`, `~/`, absolute, and relative paths

### js/blog.js (432 lines)
- **Module pattern**: `const BlogSystem = (() => { ... })();`
- **Post schema**: `{ slug, title, date, category, tags[], excerpt, content, author, readTime }`
- **6 seeded posts**:
  1. `intentional-listening` (philosophy) -- 2025-02-10
  2. `fair-play-manifesto` (business) -- 2025-01-28
  3. `future-of-music-2035` (futurism) -- 2025-02-05
  4. `building-in-public` (entrepreneurship) -- 2025-01-15
  5. `nfc-revolution` (technology) -- 2025-02-01
  6. `gospel-music-intelligence` (research) -- 2025-01-20
- **Categories**: philosophy, business, futurism, entrepreneurship, technology, research
- **Exported API**: `addPost`, `list`, `get`, `categories`, `tags`, `search`, `formatListing`, `formatPost`, `seedPosts`
- **Markdown rendering**: Simple regex-based (headers -> UPPERCASE, lists preserved, blockquotes -> `|`, bold/italic stripped)

### js/ai-chat.js (365 lines)
- **Module pattern**: `const AIChat = (() => { ... })();`
- **Knowledge base**: identity, 8 projects, 9 philosophy quotes, 6 stats
- **16 regex patterns** matching topics: identity, MINY, projects, Fair-Play, funding, gospel, book, NFC, podcasts, contact, philosophy, future, stats, help
- **Anti-bot detection**: scores inputs against 12 agent signals (JSON, API, curl, scraper keywords)
- **Exported API**: `ask`, `detectAgent`, `agentResponse`

### js/terminal.js (948 lines)
- **IIFE**: `(() => { 'use strict'; ... })();`
- **State object**: history, historyIndex, inputHistory, crtEnabled, themeIndex, themes, soundEnabled, aiMode, bootComplete, commandTimestamps, sessionStart
- **ASCII logos**: `ASCII_LOGO` (block unicode, 12 lines) and `ASCII_SMALL` (compact, 8 lines) -- both spell "ALET VIEGAS"
- **Boot sequence**: 24 messages with staggered delays simulating POST check, kernel modules, neural handshake
- **30+ commands** organized as:
  - **Navigation**: `ls`, `cd`, `cat`, `pwd`, `tree`, `find`, `grep`
  - **Content**: `about`, `projects`, `resume`, `links`, `contact`, `mail`
  - **Blog**: `blog ls|read|search|categories|tags`
  - **AI**: `ai` (interactive mode), `ai <question>` (direct)
  - **System**: `clear`, `cls`, `theme`, `crt`, `history`, `whoami`, `date`, `uptime`, `neofetch`
  - **Easter eggs**: `matrix`, `easter`, `fortune`, `cow`, `sudo`, `vim`, `exit`
- **Aliases**: `dir`->`ls`, `type`/`more`/`less`->`cat`, `man`->`help`, `info`->`about`
- **Blocked commands**: `echo`, `rm`, `mv`, `cp`, `touch`, `mkdir`, `wget`, `curl`, `ssh` (read-only terminal)
- **Tab autocomplete**: 30+ completions including blog slugs and file paths
- **Anti-bot**: detects rapid-fire commands (< 100ms avg over 5 commands)
- **Event handlers**: Enter, ArrowUp/Down, Tab, Ctrl+L (clear), Ctrl+C (cancel/exit AI)
- **Mobile bar**: dispatches commands on tap
- **Initialization**: calls `BlogSystem.seedPosts()` then `runBootSequence()`

## Design Tokens

| Token              | Amber (default) | Green     | Blue      | White     |
|--------------------|-----------------|-----------|-----------|-----------|
| `--fg`             | `#fbbf24`       | `#22c55e` | `#38bdf8` | `#e4e4e7` |
| `--fg-dim`         | `#92711a`       | `#166534` | `#1e6fa0` | `#71717a` |
| `--fg-bright`      | `#fde68a`       | `#86efac` | `#bae6fd` | `#ffffff` |
| `--accent`         | `#f59e0b`       | `#4ade80` | `#0ea5e9` | `#a1a1aa` |
| `--bg`             | `#0a0a0a`       | (same)    | (same)    | (same)    |
| `--bg-alt`         | `#111111`       | (same)    | (same)    | (same)    |

- **Font**: JetBrains Mono (primary), Fira Code (fallback), Courier New (system)
- **Font size**: 14px desktop, 13px tablet, 12px phone
- **Line height**: 1.6

## Available Commands (complete list)

```
help, about, projects, resume, links, contact, mail <msg>
ls [-a] [path], cd <path>, cat <file>, pwd, tree [path], find <pattern>, grep <text> [path]
blog, blog ls [filter], blog read <slug>, blog search <query>, blog categories, blog tags
ai, ai <question>
clear, cls, theme, crt, history, whoami, date, uptime, neofetch
matrix, easter, fortune, cow, sudo, vim, exit
```

## Blog Post Slugs (for `blog read <slug>`)

```
intentional-listening
fair-play-manifesto
future-of-music-2035
building-in-public
nfc-revolution
gospel-music-intelligence
```

## Content & Identity Reference

### Who is Alet Viegas
- New York Based Futurist & Tech Entrepreneur
- Founder & CEO of VE LAB / MINY
- Based in Manhattan, NYC
- Email: hello@minyvinyl.com
- Phone: +1 (415) 936-7377
- Web: minyvinyl.com

### Key Projects
1. **MINY Vinyl** -- NFC-enabled physical music collectibles (minyvinyl.com)
2. **MINY Launchpad** -- $8,900 artist funding program (minyvinyl.com/launchpad/artists)
3. **Fair-Play 2.0** -- 18-month anti-label term sheet (minyvinyl.com/fair-play)
4. **Quantum Mixtape** -- Book on future of music, April 2026, 100 copies (minyvinyl.com/qmixtape)
5. **MINY PODS** -- Podcast-to-collectible platform, 70% revenue share (minyvinyl.com/minypods)
6. **Sacred Collection (Non Nobis)** -- Digital Parables, prayers as NFC devotionals (minyvinyl.com/non-nobis)
7. **Mystery Merch** -- Limited NFC t-shirts at $199 (minyvinyl.com/mystery-merch)
8. **GMI Report** -- Gospel Market Intelligence 2026 (minyvinyl.com/gmireport)

### Key Stats
- 5,000+ curators
- $8,900 artist funding per track
- 1,200+ podcast creators
- $2.3M paid to creators (2025)
- 92% repeat purchase rate
- 4.8/5.0 platform rating
- 31,900% YouTube search growth for gospel

### Core Philosophy
- "Listen With Intent. Own With Equity."
- "Intentional listening is a superpower."
- "The best music is never in your feed."
- "The future of music will be physical again."
- "AI should amplify artists, not replace them."
- "The Gospel will be Coded, not just Canonized."
- "Digital is convenient. Physical is meaningful."
- "Every stream should be an investment."

### Related Existing Website
The MINY Vinyl website (minyvinyl.com) is a React 18 + Vite + Tailwind + Firebase SPA located at:
`/Users/aletviegas/Documents/opencode26/minyvinyl-web-v1/`
Use it as reference for content accuracy, branding, and project details.

## Development Workflow

### Serve locally
```bash
cd /Users/aletviegas/Documents/opencode26/aletclaudex
python3 -m http.server 8888
# Open http://localhost:8888
```

### No build step required
This is a zero-dependency static site. Edit files and refresh the browser.

### Testing commands in browser console
```javascript
// Test filesystem
FileSystem.ls('/home/alet');
FileSystem.cat('about.txt');
FileSystem.find('.', '*.txt');

// Test blog
BlogSystem.list();
BlogSystem.get('intentional-listening');
BlogSystem.search('gospel');

// Test AI
AIChat.ask('what is MINY?');
AIChat.ask('who is alet');
```

## Roadmap & Extension Points

### Phase 1: Terminal Robustness (CURRENT)
- [x] Boot sequence with ASCII art
- [x] 30+ commands with filesystem simulation
- [x] Blog system with 6 posts, search, categories
- [x] AI assistant with 16 knowledge patterns
- [x] 4 color themes + CRT effect
- [x] Mobile responsive with command bar
- [x] Anti-bot detection
- [x] Easter eggs
- [ ] Add more blog posts (aim for 20+)
- [ ] Add `page` command for long-form inner pages (e.g., `page fair-play`, `page launchpad`)
- [ ] Add `open <url>` command to open links in new tab
- [ ] Add `share` command to copy current URL/state to clipboard
- [ ] Add `rss` command to output blog RSS feed
- [ ] Add `sitemap` command
- [ ] Persist theme/CRT preferences in localStorage
- [ ] Add sound effects (key press, boot, error)
- [ ] Add `banner` command to re-show ASCII logo
- [ ] Add `changelog` command for version history
- [ ] Improve `neofetch` to show logo side-by-side with info

### Phase 2: Content Management
- [ ] Move blog posts to external JSON/MD files in `content/posts/`
- [ ] Add front-matter parsing for blog posts
- [ ] Create `content/pages/` for standalone pages
- [ ] Add image support (ASCII art rendering or inline base64)
- [ ] Add `gallery` command for project screenshots
- [ ] Add `video` command to embed/link YouTube videos
- [ ] Support loading content from external URLs (fetch API)

### Phase 3: Enhanced Blog
- [ ] Add pagination for long posts (`more`/`less` with page breaks)
- [ ] Add related posts at end of each post
- [ ] Add reading progress indicator
- [ ] Add `blog latest` command
- [ ] Add `blog random` command
- [ ] Add newsletter signup via `subscribe` command
- [ ] Add blog post comments (stored in localStorage or external service)

### Phase 4: Inner Pages System
- [ ] Create `pages.js` module for rich inner pages
- [ ] Map MINY website pages to terminal pages:
  - `page launchpad` -- Artist funding details
  - `page fair-play` -- Full term sheet
  - `page pods` -- MINY PODS creator platform
  - `page sacred` -- Non Nobis collection
  - `page atelier` -- Custom t-shirt program
  - `page insider` -- Founding membership
  - `page signal` -- Founder briefing
  - `page events` -- NYC events
- [ ] Add navigation between pages (`next`, `prev`, `back`)
- [ ] Add breadcrumb trail in prompt

### Phase 5: Forms & Interactivity
- [ ] Add conversational form system (`apply` command for artist applications)
- [ ] Multi-step terminal forms with validation
- [ ] `subscribe` command for newsletter (email collection)
- [ ] `waitlist` command for Quantum Mixtape
- [ ] `request` command for MINY collectible orders
- [ ] Store form submissions (Firebase, Supabase, or Formspree)

### Phase 22: AI Integration (FUTURE)
- [ ] Google OAuth login via `login google` command
- [ ] External LLM integration (free tier API wrapper)
- [ ] Enhanced `ai` command with real LLM responses
- [ ] Context-aware AI that knows current page/post
- [ ] AI-powered blog search and recommendations
- [ ] Conversational forms powered by AI
- [ ] Rate limiting per authenticated user
- [ ] No AI features for unauthenticated users (keep current rule-based fallback)

## Agent Coding Standards

### JavaScript
- Use module pattern (`const Module = (() => { ... })();`) for all new modules
- All modules expose API via `return { ... }` at the end
- No npm packages -- browser-native JS only
- Use `const` and `let`, never `var`
- Template literals for string interpolation
- All terminal output goes through `printLine()` or `printLines()` in terminal.js

### CSS
- Use CSS custom properties (`var(--token)`) for all colors
- New themes must override the same set of variables
- All output styling uses `#output .line-*` class pattern
- Mobile-first is not required (terminal is desktop-first) but must not break on mobile

### HTML
- Keep `index.html` minimal -- logic lives in JS files
- Maintain SEO tags and structured data
- Keep the honeypot div for anti-bot
- `<noscript>` fallback must show basic contact info

### Adding a New Command
1. Add handler function to `commands` object in `terminal.js`
2. Add to `help` command output under appropriate section
3. Add to `autocompleteList` array
4. If blog-related, add to `blog` switch statement instead

### Adding a New Blog Post
Call `BlogSystem.addPost()` in the `seedPosts()` function of `blog.js`:
```javascript
addPost({
  slug: 'my-new-post',
  title: 'My New Post Title',
  date: '2025-02-15',
  category: 'philosophy',  // philosophy|business|futurism|entrepreneurship|technology|research
  tags: ['tag1', 'tag2'],
  excerpt: 'One-line description.',
  content: `# My New Post Title\n\nPost body in markdown...`
});
```
Also add `'blog read my-new-post'` to `autocompleteList` in `terminal.js`.

### Adding a New Filesystem File
Call `FileSystem.addFile()` or add directly to the `tree` object in `filesystem.js`:
```javascript
// Dynamic (at runtime)
FileSystem.addFile('/home/alet/newfile.txt', 'File content here');

// Static (in tree definition)
'newfile.txt': { type: TYPE.FILE, content: 'File content here' }
```

## Related Repository Files

| Resource                          | Path                                                            |
|-----------------------------------|-----------------------------------------------------------------|
| Root AGENTS.md                    | `/Users/aletviegas/Documents/opencode26/AGENTS.md`              |
| MINY website source               | `/Users/aletviegas/Documents/opencode26/minyvinyl-web-v1/`      |
| MINY Ven (alt site)               | `/Users/aletviegas/Documents/opencode26/miny-ven/`              |
| Gmail classifier                  | `/Users/aletviegas/Documents/opencode26/gmail-classifier/`      |
| ElevenLabs MCP server             | `/Users/aletviegas/Documents/opencode26/elevenlabs-mcp/`        |
| Websearch plugin                  | `/Users/aletviegas/Documents/opencode26/opencode-websearch-cited/` |
| GMI report HTML                   | `/Users/aletviegas/Documents/opencode26/minyvinyl-web-v1/public/gmireport/` |
| Outreach data                     | `/Users/aletviegas/Documents/opencode26/miny-outreach/`         |

## Quick Start for Agents

1. Read this file first
2. Serve the site: `python3 -m http.server 8888` from this directory
3. Open `http://localhost:8888` and test commands
4. All source is in 4 JS files + 1 CSS file + 1 HTML file
5. No build step. Edit and refresh.
6. Check the Roadmap section for what to build next
7. Follow the coding standards above
8. Test in browser console using the API references above
