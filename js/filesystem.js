/* ============================================================
   VIRTUAL FILESYSTEM
   Simulates a Unix-like file system for terminal navigation
   ============================================================ */

const FileSystem = (() => {
  // File types
  const TYPE = { DIR: 'dir', FILE: 'file', LINK: 'link' };

  // The virtual filesystem tree
  const tree = {
    '/': {
      type: TYPE.DIR,
      children: {
        'home': {
          type: TYPE.DIR,
          children: {
            'alet': {
              type: TYPE.DIR,
              children: {
                'about.txt': {
                  type: TYPE.FILE,
                  content: `
  ALET VIEGAS
  ============================================================
  New York Based Futurist & Tech Entrepreneur

  Location:   Manhattan, New York City
  Focus:      Innovation, Music Technology, AI, Sustainability
  Company:    VE LAB / MINY (minyvinyl.com)

  I build at the intersection of innovation and human
  experience. My work spans music technology, AI-powered
  platforms, and physical-digital convergence.

  MINY is the investment layer for intentional sound --
  funding creators, empowering curators, and reclaiming
  music from the machines.

  "Listen With Intent. Own With Equity."

  CURRENT PROJECTS:
  - MINY Vinyl: NFC-enabled physical music collectibles
  - MINY Launchpad: $8,900 artist funding program
  - Fair-Play 2.0: Anti-label artist term sheets
  - Quantum Mixtape: Book on the future of music (2026)
  - MINY PODS: Podcast-to-collectible platform
  - Sacred Collection: Digital Parables & devotionals

  CONNECT:
  - Email:    hello@minyvinyl.com
  - Phone:    +1 (415) 936-7377
  - Web:      minyvinyl.com
  - Blog:     blog.minyvinyl.com
  ============================================================
`
                },
                'resume.txt': {
                  type: TYPE.FILE,
                  content: `
  EXPERIENCE
  ============================================================

  VE LAB / MINY                         2024 - Present
  Founder & CEO
  - Built NFC-enabled physical music collectible platform
  - Launched artist funding program ($8,900 per track)
  - Created Fair-Play 2.0 anti-label term sheets
  - Scaled to 5,000+ curators
  - Anchor Studio Network across NYC & Amsterdam

  PHILOSOPHY
  ============================================================
  "Streaming has turned music into background noise.
   Algorithms decide what you hear based on data, not soul.
   We are building the antidote."

  FOCUS AREAS
  ============================================================
  - Music Technology & Physical-Digital Convergence
  - AI-Powered Creative Platforms
  - Artist Empowerment & Equitable Music Industry Models
  - Intentional Listening & Curation
  - Gospel Music Intelligence & Market Research
  ============================================================
`
                },
                'projects': {
                  type: TYPE.DIR,
                  children: {
                    'miny-vinyl.txt': {
                      type: TYPE.FILE,
                      content: `
  MINY VINYL
  ============================================================
  The investment layer for intentional sound.

  We fund the creators, you curate the mixtapes, and
  together we reclaim music from the machines.

  KEY FEATURES:
  - NFC-enabled physical vinyl collectibles
  - Tap your phone to unlock playlists, unreleased drops,
    voice notes, and behind-the-scenes content
  - 100% streaming royalties to artists
  - Limited edition drops (100 units worldwide)

  WEBSITE: https://minyvinyl.com
  MIXTAPES: https://minyfy.minyvinyl.com
  ============================================================
`
                    },
                    'fair-play.txt': {
                      type: TYPE.FILE,
                      content: `
  FAIR-PLAY 2.0
  ============================================================
  Own Your Masters. Keep 100% Streaming. Launch Faster.

  An 18-month partnership that funds your release,
  explodes your reach, and hands your catalog back.
  No label traps. No royalty skimming.

  THE DEAL:
  - 100% Streaming Revenue from Day 0
  - 18-Month Ownership Limit (then it's yours)
  - 65% Sync Revenue Up Front
  - $5k Hard-Cap Budget (transparent)
  - Full Dashboard + Audit Clause

  vs. TRADITIONAL LABELS:
  +---------------------------+---------------------------+
  | Label "Gotcha"            | Fair-Play 2.0 Antidote    |
  +---------------------------+---------------------------+
  | 80% royalty take          | 0% royalty take           |
  | Life-of-copyright lock    | 18-month reversion        |
  | Hidden recoupment fees    | $5k hard cap, auditable   |
  | No creative control       | Full branding control     |
  | No exit clause            | Buy-back or auto-revert   |
  +---------------------------+---------------------------+
  ============================================================
`
                    },
                    'quantum-mixtape.txt': {
                      type: TYPE.FILE,
                      content: `
  QUANTUM MIXTAPE (BOOK)
  ============================================================
  "In 2014, a Confidential Memo Outlined the Future of
   Music. It Was Only Half the Story."

  By Alet Viegas

  What if the next decade isn't about streaming wars,
  but about neural symphonies? Not about market share,
  but about consciousness share?

  RELEASE: April 6, 2026
  EDITION: Limited to 100 hand-numbered copies

  HIGHLIGHTS:
  - The Goldberg Memo Deconstructed
  - From Strategy to Sci-Fi
  - Actionable Futurism
  - The New Business Models

  FOR: Visionaries, Investors, Builders, Strategists
  ============================================================
`
                    },
                    'miny-pods.txt': {
                      type: TYPE.FILE,
                      content: `
  MINY PODS
  ============================================================
  Turn Your Podcast Into Collectible Revenue

  Create limited-edition NFC collectibles for your
  milestone episodes. Your superfans get exclusive
  content. You keep 70% of every sale. Zero upfront.

  STATS:
  - 1,200+ Creators
  - $2.3M Paid to Creators (2025)
  - 4.8/5.0 Rating
  - 92% Repeat Purchase Rate

  HOW IT WORKS:
  1. Choose your milestone episode
  2. We design the collectible
  3. Fans pre-order
  4. You get paid

  APPLY: https://minyvinyl.com/minypods
  ============================================================
`
                    },
                    'sacred-collection.txt': {
                      type: TYPE.FILE,
                      content: `
  NON NOBIS DOMINE -- SACRED COLLECTION
  ============================================================
  "Not to us, O Lord."

  A living collection of parables, prayers, and
  devotionals as physical MINY collectibles.

  INCLUDED:
  - St. Patrick's Breastplate (cinematic audio)
  - 12 Digital Parables (Sower to Ten Virgins)
  - The Lord's Prayer (ambient recording)
  - The Beatitudes (audio teachings)

  Each available as NFC-enabled physical MINY
  collectibles that play audio when tapped.

  EXPLORE: https://minyvinyl.com/non-nobis
  ============================================================
`
                    }
                  }
                },
                'blog': {
                  type: TYPE.DIR,
                  children: {} // populated dynamically by blog.js
                },
                '.secrets': {
                  type: TYPE.FILE,
                  content: `
  ============================================================
  You found the hidden file. Not bad.

  Here's what the algorithms don't want you to know:

  1. The best music is never in your feed.
  2. Intentional listening is a superpower.
  3. The future of music will be physical again.
  4. AI should amplify artists, not replace them.
  5. Every stream should be an investment.

  Type 'easter' for more surprises.
  ============================================================
`
                },
                'links.txt': {
                  type: TYPE.FILE,
                  content: `
  LINKS
  ============================================================
  MINY Vinyl:      https://minyvinyl.com
  Create Mixtape:  https://minyfy.minyvinyl.com
  Blog:            https://blog.minyvinyl.com
  Sacred:          https://minyvinyl.com/non-nobis
  MINY PODS:       https://minyvinyl.com/minypods
  Artist Funding:  https://minyvinyl.com/launchpad/artists
  Gospel Intel:    https://minyvinyl.com/gmireport
  ============================================================
`
                }
              }
            }
          }
        },
        'etc': {
          type: TYPE.DIR,
          children: {
            'motd': {
              type: TYPE.FILE,
              content: 'Welcome to AletOS v2.6.0 | "The future is intentional." | Type help for commands.'
            },
            'hostname': {
              type: TYPE.FILE,
              content: 'alet-nyc-terminal'
            }
          }
        },
        'var': {
          type: TYPE.DIR,
          children: {
            'log': {
              type: TYPE.DIR,
              children: {
                'visitor.log': {
                  type: TYPE.FILE,
                  content: `[${new Date().toISOString()}] New session initialized\n[${new Date().toISOString()}] Terminal ready`
                }
              }
            }
          }
        }
      }
    }
  };

  let cwd = '/home/alet';

  // Resolve a path (supports . .. ~ / and relative)
  function resolvePath(input) {
    if (!input || input === '~') return '/home/alet';
    if (input.startsWith('~/')) input = '/home/alet/' + input.slice(2);
    if (!input.startsWith('/')) input = cwd + '/' + input;

    const parts = input.split('/').filter(Boolean);
    const resolved = [];
    for (const part of parts) {
      if (part === '.') continue;
      if (part === '..') { resolved.pop(); continue; }
      resolved.push(part);
    }
    return '/' + resolved.join('/');
  }

  // Get a node from the tree by path
  function getNode(path) {
    if (path === '/') return tree['/'];
    const parts = path.split('/').filter(Boolean);
    let node = tree['/'];
    for (const part of parts) {
      if (!node || node.type !== TYPE.DIR || !node.children || !node.children[part]) {
        return null;
      }
      node = node.children[part];
    }
    return node;
  }

  // List directory contents
  function ls(path) {
    const resolved = resolvePath(path || '.');
    const node = getNode(resolved);
    if (!node) return { error: `ls: cannot access '${path || '.'}': No such file or directory` };
    if (node.type !== TYPE.DIR) return { error: `ls: '${path}': Not a directory` };

    const entries = [];
    for (const [name, child] of Object.entries(node.children)) {
      entries.push({
        name,
        type: child.type,
        isHidden: name.startsWith('.')
      });
    }
    return { entries, path: resolved };
  }

  // Change directory
  function cd(path) {
    const resolved = resolvePath(path || '~');
    const node = getNode(resolved);
    if (!node) return { error: `cd: no such directory: ${path}` };
    if (node.type !== TYPE.DIR) return { error: `cd: not a directory: ${path}` };
    cwd = resolved;
    return { path: cwd };
  }

  // Read a file
  function cat(path) {
    if (!path) return { error: 'cat: missing operand' };
    const resolved = resolvePath(path);
    const node = getNode(resolved);
    if (!node) return { error: `cat: ${path}: No such file or directory` };
    if (node.type === TYPE.DIR) return { error: `cat: ${path}: Is a directory` };
    return { content: node.content };
  }

  // Get current working directory
  function pwd() {
    return cwd;
  }

  // Get display prompt path (abbreviate /home/alet as ~)
  function getPromptPath() {
    if (cwd === '/home/alet') return '~';
    if (cwd.startsWith('/home/alet/')) return '~' + cwd.slice(10);
    return cwd;
  }

  // Add a file to the tree (used by blog system)
  function addFile(path, content) {
    const parts = path.split('/').filter(Boolean);
    const fileName = parts.pop();
    let node = tree['/'];
    for (const part of parts) {
      if (!node.children[part]) {
        node.children[part] = { type: TYPE.DIR, children: {} };
      }
      node = node.children[part];
    }
    node.children[fileName] = { type: TYPE.FILE, content };
  }

  // Find files matching a pattern
  function find(startPath, pattern) {
    const results = [];
    const regex = new RegExp(pattern.replace(/\*/g, '.*').replace(/\?/g, '.'), 'i');

    function walk(path, node) {
      if (node.type === TYPE.DIR && node.children) {
        for (const [name, child] of Object.entries(node.children)) {
          const fullPath = path === '/' ? `/${name}` : `${path}/${name}`;
          if (regex.test(name)) results.push(fullPath);
          if (child.type === TYPE.DIR) walk(fullPath, child);
        }
      }
    }

    const resolved = resolvePath(startPath);
    const node = getNode(resolved);
    if (node) walk(resolved, node);
    return results;
  }

  // Grep: search file contents
  function grep(pattern, path) {
    const results = [];
    const regex = new RegExp(pattern, 'gi');

    function searchNode(nodePath, node) {
      if (node.type === TYPE.FILE && node.content) {
        const lines = node.content.split('\n');
        lines.forEach((line, i) => {
          if (regex.test(line)) {
            results.push({ file: nodePath, line: i + 1, text: line.trim() });
          }
        });
      }
      if (node.type === TYPE.DIR && node.children) {
        for (const [name, child] of Object.entries(node.children)) {
          searchNode(nodePath === '/' ? `/${name}` : `${nodePath}/${name}`, child);
        }
      }
    }

    const resolved = resolvePath(path || '.');
    const node = getNode(resolved);
    if (node) searchNode(resolved, node);
    return results;
  }

  // Tree: visual tree display
  function printTree(path, depth = 2) {
    const resolved = resolvePath(path || '.');
    const node = getNode(resolved);
    if (!node || node.type !== TYPE.DIR) return [`${path || '.'}: not a directory`];

    const lines = [resolved];
    function walk(n, prefix, currentDepth) {
      if (currentDepth >= depth) return;
      const entries = Object.entries(n.children || {});
      entries.forEach(([name, child], i) => {
        const isLast = i === entries.length - 1;
        const connector = isLast ? '\u2514\u2500\u2500 ' : '\u251c\u2500\u2500 ';
        const icon = child.type === TYPE.DIR ? '\ud83d\udcc1 ' : '';
        lines.push(`${prefix}${connector}${name}`);
        if (child.type === TYPE.DIR) {
          walk(child, prefix + (isLast ? '    ' : '\u2502   '), currentDepth + 1);
        }
      });
    }
    walk(node, '', 0);
    return lines;
  }

  return {
    ls, cd, cat, pwd, getPromptPath, addFile, find, grep, printTree,
    resolvePath, getNode, TYPE
  };
})();
