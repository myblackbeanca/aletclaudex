/* ============================================================
   TERMINAL ENGINE
   Main controller: boot sequence, commands, rendering, state
   ============================================================ */

(() => {
  'use strict';

  // ---- State ----
  const state = {
    history: [],
    historyIndex: -1,
    inputHistory: [],   // for agent detection
    crtEnabled: true,
    themeIndex: 0,
    themes: ['', 'theme-green', 'theme-blue', 'theme-white'],
    themeNames: ['amber', 'green', 'blue', 'white'],
    soundEnabled: false,
    aiMode: false,
    bootComplete: false,
    commandTimestamps: [],
    sessionStart: Date.now()
  };

  // ---- DOM refs ----
  const $ = (id) => document.getElementById(id);
  const output = $('output');
  const cmdInput = $('cmd-input');
  const promptEl = $('prompt');
  const bootScreen = $('boot-screen');
  const bootText = $('boot-text');
  const termContainer = $('terminal-container');
  const termBody = $('terminal-body');

  // ---- ASCII Art ----
  const ASCII_LOGO = `
   █████╗ ██╗     ███████╗████████╗
  ██╔══██╗██║     ██╔════╝╚══██╔══╝
  ███████║██║     █████╗     ██║
  ██╔══██║██║     ██╔══╝     ██║
  ██║  ██║███████╗███████╗   ██║
  ╚═╝  ╚═╝╚══════╝╚══════╝   ╚═╝

  ██╗   ██╗██╗███████╗ ██████╗  █████╗ ███████╗
  ██║   ██║██║██╔════╝██╔════╝ ██╔══██╗██╔════╝
  ██║   ██║██║█████╗  ██║  ███╗███████║███████╗
  ╚██╗ ██╔╝██║██╔══╝  ██║   ██║██╔══██║╚════██║
   ╚████╔╝ ██║███████╗╚██████╔╝██║  ██║███████║
    ╚═══╝  ╚═╝╚══════╝ ╚═════╝ ╚═╝  ╚═╝╚══════╝
`;

  const ASCII_SMALL = `
    _   _    ___ _____
   /_\\ | |  | __|_   _|
  / _ \\| |__| _|  | |
 /_/ \\_\\____|___| |_|
 __   _____ ___  ___   _   ___
 \\ \\ / /_ _| __|/ __| /_\\ / __|
  \\ V / | || _|| (_ |/ _ \\\\__ \\
   \\_/ |___|___|\\___/_/ \\_\\___/
`;

  const DIVIDER = '  ' + '='.repeat(62);
  const THIN_DIVIDER = '  ' + '-'.repeat(62);

  // ---- Boot Sequence ----
  const bootMessages = [
    { text: 'AletOS v2.6.0 -- POST Check', delay: 80 },
    { text: 'CPU: Neural-Optimized ARM (Quantum-Ready)', delay: 60 },
    { text: 'RAM: 2.6 PB Consciousness Buffer', delay: 50 },
    { text: 'GPU: Intentional Rendering Engine v4.2', delay: 50 },
    { text: 'NFC: Subsystem initialized', delay: 40 },
    { text: 'DISK: /dev/soul mounted (read-write)', delay: 40 },
    { text: '', delay: 100 },
    { text: 'Loading kernel modules...', delay: 80 },
    { text: '  [OK] music.intention.core', delay: 40 },
    { text: '  [OK] equity.artist.fair-play', delay: 40 },
    { text: '  [OK] nfc.physical-digital-bridge', delay: 40 },
    { text: '  [OK] ai.amplify-not-replace', delay: 40 },
    { text: '  [OK] gospel.coded-not-canonized', delay: 40 },
    { text: '  [OK] blog.terminal-native', delay: 40 },
    { text: '  [OK] agent.detection.v3', delay: 40 },
    { text: '', delay: 60 },
    { text: 'Establishing neural handshake... done.', delay: 120 },
    { text: 'Verifying visitor identity... human detected.', delay: 100 },
    { text: '', delay: 80 },
    { text: '============================================', delay: 30 },
    { text: '  "The future is intentional."', delay: 60 },
    { text: '============================================', delay: 30 },
    { text: '', delay: 100 },
    { text: 'Terminal ready. Type "help" to begin.', delay: 80 },
    { text: '', delay: 200 }
  ];

  async function runBootSequence() {
    for (const msg of bootMessages) {
      bootText.textContent += msg.text + '\n';
      bootText.scrollTop = bootText.scrollHeight;
      await sleep(msg.delay);
    }
    await sleep(400);
    bootScreen.classList.add('fade-out');
    await sleep(800);
    bootScreen.style.display = 'none';
    termContainer.classList.remove('hidden');
    document.body.classList.add('crt');
    state.bootComplete = true;

    // Welcome message
    printAsciiLogo();
    printLines([
      '',
      '  Welcome to the terminal of Alet Viegas.',
      '  New York Based Futurist & Tech Entrepreneur.',
      '',
      '  Type "help" for available commands.',
      '  Type "about" to learn more.',
      '  Type "blog ls" to browse articles.',
      '  Type "ai" to chat with an AI assistant.',
      ''
    ], 'line-info');

    cmdInput.focus();
  }

  // ---- Rendering ----
  function printLine(text, className = 'line-info') {
    const div = document.createElement('div');
    div.className = `line ${className}`;
    div.textContent = text;
    output.appendChild(div);
    scrollToBottom();
  }

  function printLines(lines, className = 'line-info') {
    lines.forEach(line => printLine(line, className));
  }

  function printHTML(html) {
    const div = document.createElement('div');
    div.className = 'line';
    div.innerHTML = html;
    output.appendChild(div);
    scrollToBottom();
  }

  function printAsciiLogo() {
    const isMobile = window.innerWidth < 600;
    const logo = isMobile ? ASCII_SMALL : ASCII_LOGO;
    logo.split('\n').forEach(line => {
      printLine(line, 'line-ascii');
    });
  }

  function printDivider() {
    printLine(DIVIDER, 'line-divider');
  }

  function printPromptEcho(cmd) {
    printLine(`alet@nyc:${FileSystem.getPromptPath()}$ ${cmd}`, 'line-cmd');
  }

  function scrollToBottom() {
    termBody.scrollTop = termBody.scrollHeight;
  }

  function updatePrompt() {
    promptEl.textContent = `alet@nyc:${FileSystem.getPromptPath()}$ `;
  }

  function clearOutput() {
    output.innerHTML = '';
  }

  // ---- Utilities ----
  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // ---- Command Processing ----
  const commands = {
    help: () => {
      printLines([
        '',
        '  AVAILABLE COMMANDS',
        DIVIDER,
        '',
        '  NAVIGATION',
        '  ls [path]          List directory contents',
        '  cd <path>          Change directory (cd ~, cd .., cd projects)',
        '  cat <file>         Read a file',
        '  pwd                Print working directory',
        '  tree [path]        Show directory tree',
        '  find <pattern>     Find files matching pattern',
        '  grep <text> [path] Search file contents',
        '',
        '  CONTENT',
        '  about              About Alet Viegas',
        '  projects           Current projects',
        '  links              Important links',
        '  resume             Experience & background',
        '  contact            Contact information & form',
        '',
        '  BLOG',
        '  blog ls [filter]   List blog posts (filter by category/tag)',
        '  blog read <slug>   Read a blog post',
        '  blog search <q>    Search blog posts',
        '  blog categories    List categories',
        '  blog tags          List tags',
        '',
        '  AI ASSISTANT',
        '  ai                 Enter AI chat mode',
        '  ai <question>      Ask a direct question',
        '',
        '  SYSTEM',
        '  clear / cls        Clear the screen',
        '  theme              Cycle color theme',
        '  crt                Toggle CRT scanline effect',
        '  history            Show command history',
        '  whoami             Display current user',
        '  date               Show current date/time',
        '  uptime             Show session uptime',
        '  neofetch           System info display',
        '  matrix             Matrix rain effect',
        '  easter             Hidden surprises',
        '',
        '  TIP: Use Tab for autocomplete, Up/Down for history.',
        ''
      ]);
    },

    about: () => {
      const result = FileSystem.cat('about.txt');
      if (result.error) {
        printLine(result.error, 'line-error');
      } else {
        printLines(result.content.split('\n'), 'line-info');
      }
    },

    projects: () => {
      const projectFiles = ['miny-vinyl.txt', 'fair-play.txt', 'quantum-mixtape.txt', 'miny-pods.txt', 'sacred-collection.txt'];
      printLine('');
      printLine('  PROJECTS', 'line-heading');
      printLine('');
      projectFiles.forEach((file, i) => {
        const result = FileSystem.cat(`projects/${file}`);
        if (!result.error) {
          // Just print the first few lines as a summary
          const lines = result.content.split('\n').filter(l => l.trim());
          const name = lines[0] || file;
          const desc = lines[1] || '';
          printLine(`  [${i + 1}] ${name.trim()}`, 'line-accent');
          printLine(`      ${desc.trim()}`, 'line-dim');
          printLine('');
        }
      });
      printLine('  Use: cat projects/<name>.txt for details', 'line-dim');
      printLine('');
    },

    resume: () => {
      const result = FileSystem.cat('resume.txt');
      if (result.error) printLine(result.error, 'line-error');
      else printLines(result.content.split('\n'), 'line-info');
    },

    links: () => {
      const result = FileSystem.cat('links.txt');
      if (result.error) printLine(result.error, 'line-error');
      else printLines(result.content.split('\n'), 'line-info');
    },

    contact: () => {
      printLines([
        '',
        '  CONTACT ALET VIEGAS',
        DIVIDER,
        '',
        '  Email:    hello@minyvinyl.com',
        '  Phone:    +1 (415) 936-7377',
        '  Location: Manhattan, New York City',
        '  Web:      minyvinyl.com',
        '  Blog:     blog.minyvinyl.com',
        '',
        '  --- SEND A MESSAGE ---',
        '',
        '  To send a message directly, use:',
        '    mail <your message here>',
        '',
        '  Or click below to open your email client:',
        ''
      ]);
      printHTML('  <a href="mailto:hello@minyvinyl.com" class="line-link" style="color: var(--link); text-decoration: underline;">  > hello@minyvinyl.com</a>');
      printLine('');
    },

    mail: (args) => {
      if (!args || args.trim() === '') {
        printLines([
          '',
          '  Usage: mail <your message>',
          '  Example: mail Hey Alet, love the terminal site!',
          '',
          '  Your message will be prepared as a mailto link.',
          ''
        ]);
        return;
      }
      const subject = encodeURIComponent('Message from Terminal Visitor');
      const body = encodeURIComponent(args);
      const mailto = `mailto:hello@minyvinyl.com?subject=${subject}&body=${body}`;
      printLines([
        '',
        '  Message prepared. Opening email client...',
        ''
      ], 'line-success');
      window.open(mailto, '_blank');
    },

    // Filesystem commands
    ls: (args) => {
      const showHidden = args && args.includes('-a');
      const path = args ? args.replace(/-[a-z]+\s*/g, '').trim() : '';
      const result = FileSystem.ls(path || '.');

      if (result.error) {
        printLine(`  ${result.error}`, 'line-error');
        return;
      }

      printLine('');
      result.entries.forEach(entry => {
        if (!showHidden && entry.isHidden) return;
        if (entry.type === 'dir') {
          printLine(`  ${entry.name}/`, 'line-accent');
        } else {
          printLine(`  ${entry.name}`, 'line-info');
        }
      });
      printLine('');
    },

    cd: (args) => {
      const result = FileSystem.cd(args);
      if (result.error) {
        printLine(`  ${result.error}`, 'line-error');
      }
      updatePrompt();
    },

    cat: (args) => {
      if (!args) {
        printLine('  cat: missing operand', 'line-error');
        return;
      }
      const result = FileSystem.cat(args);
      if (result.error) {
        printLine(`  ${result.error}`, 'line-error');
      } else {
        printLines(result.content.split('\n'), 'line-info');
      }
    },

    pwd: () => {
      printLine(`  ${FileSystem.pwd()}`);
    },

    tree: (args) => {
      const lines = FileSystem.printTree(args || '.');
      printLine('');
      lines.forEach(l => printLine(`  ${l}`, 'line-info'));
      printLine('');
    },

    find: (args) => {
      if (!args) {
        printLine('  find: missing pattern', 'line-error');
        return;
      }
      const results = FileSystem.find('.', args);
      if (results.length === 0) {
        printLine(`  No files matching '${args}'`, 'line-dim');
      } else {
        printLine('');
        results.forEach(r => printLine(`  ${r}`, 'line-info'));
        printLine(`\n  ${results.length} result(s)`, 'line-dim');
      }
    },

    grep: (args) => {
      if (!args) {
        printLine('  grep: missing pattern', 'line-error');
        return;
      }
      const parts = args.split(/\s+/);
      const pattern = parts[0];
      const path = parts[1] || '.';
      const results = FileSystem.grep(pattern, path);

      if (results.length === 0) {
        printLine(`  No matches for '${pattern}'`, 'line-dim');
      } else {
        printLine('');
        results.slice(0, 20).forEach(r => {
          printLine(`  ${r.file}:${r.line}: ${r.text}`, 'line-info');
        });
        if (results.length > 20) {
          printLine(`  ... and ${results.length - 20} more matches`, 'line-dim');
        }
        printLine(`\n  ${results.length} match(es)`, 'line-dim');
      }
    },

    // Blog commands
    blog: (args) => {
      if (!args || args.trim() === '') {
        commands.blog('ls');
        return;
      }

      const parts = args.trim().split(/\s+/);
      const subCmd = parts[0];
      const subArgs = parts.slice(1).join(' ');

      switch (subCmd) {
        case 'ls':
        case 'list': {
          const postList = BlogSystem.list(subArgs || null);
          const lines = BlogSystem.formatListing(postList);
          printLines(lines, 'line-info');
          break;
        }
        case 'read':
        case 'view':
        case 'open': {
          if (!subArgs) {
            printLine('  Usage: blog read <slug>', 'line-error');
            printLine('  Example: blog read intentional-listening', 'line-dim');
            return;
          }
          const post = BlogSystem.get(subArgs);
          const lines = BlogSystem.formatPost(post);
          lines.forEach(line => {
            if (line.match(/^  ={2,}/)) printLine(line, 'line-divider');
            else if (line.match(/^  -{2,}/)) printLine(line, 'line-divider');
            else if (line.match(/^  ==.*==$/)) printLine(line, 'line-heading');
            else if (line.match(/^  ---.*---$/)) printLine(line, 'line-accent');
            else if (line.match(/^  Author:|^  Category:/)) printLine(line, 'line-blog-meta');
            else if (line.match(/^\s*\|/)) printLine(line, 'line-dim');
            else printLine(line, 'line-blog-body');
          });
          break;
        }
        case 'search': {
          if (!subArgs) {
            printLine('  Usage: blog search <query>', 'line-error');
            return;
          }
          const results = BlogSystem.search(subArgs);
          printLine(`\n  Search results for "${subArgs}":`, 'line-accent');
          const lines = BlogSystem.formatListing(results);
          printLines(lines, 'line-info');
          break;
        }
        case 'categories':
        case 'cats': {
          const cats = BlogSystem.categories();
          printLine('\n  CATEGORIES', 'line-heading');
          printLine('');
          Object.entries(cats).forEach(([cat, count]) => {
            printLine(`  ${cat.padEnd(20)} ${count} post(s)`, 'line-info');
          });
          printLine('\n  Use: blog ls <category> to filter', 'line-dim');
          printLine('');
          break;
        }
        case 'tags': {
          const tags = BlogSystem.tags();
          printLine('\n  TAGS', 'line-heading');
          printLine('');
          const tagList = Object.entries(tags).sort((a, b) => b[1] - a[1]);
          const tagStr = tagList.map(([tag, count]) => `${tag}(${count})`).join('  ');
          printLine(`  ${tagStr}`, 'line-info');
          printLine('\n  Use: blog ls <tag> to filter', 'line-dim');
          printLine('');
          break;
        }
        default:
          printLine(`  blog: unknown subcommand '${subCmd}'`, 'line-error');
          printLine('  Available: ls, read, search, categories, tags', 'line-dim');
      }
    },

    // AI Chat
    ai: (args) => {
      // Check for agent behavior
      const agentScore = AIChat.detectAgent(state.inputHistory);
      if (agentScore >= 3) {
        const lines = AIChat.agentResponse();
        printLines(lines, 'line-error');
        return;
      }

      if (args && args.trim() !== '') {
        // Direct question mode
        printLine('');
        printLine(`  [AI] Processing: "${args}"`, 'line-ai-prompt');
        printLine('');
        const response = AIChat.ask(args);
        printLines(response, 'line-ai');
        printLine('');
        return;
      }

      // Enter interactive AI mode
      state.aiMode = true;
      updatePrompt();
      printLines([
        '',
        '  +----------------------------------------------+',
        '  |  AI ASSISTANT MODE                           |',
        '  |  Ask me anything about Alet, MINY, or       |',
        '  |  the future of music.                        |',
        '  |                                              |',
        '  |  Type "exit" or "quit" to leave.             |',
        '  +----------------------------------------------+',
        ''
      ], 'line-ai');
    },

    // System commands
    clear: () => { clearOutput(); },
    cls: () => { clearOutput(); },

    theme: () => {
      state.themeIndex = (state.themeIndex + 1) % state.themes.length;
      document.body.className = '';
      if (state.crtEnabled) document.body.classList.add('crt');
      if (state.themes[state.themeIndex]) {
        document.body.classList.add(state.themes[state.themeIndex]);
      }
      printLine(`  Theme: ${state.themeNames[state.themeIndex]}`, 'line-success');
    },

    crt: () => {
      state.crtEnabled = !state.crtEnabled;
      document.body.classList.toggle('crt', state.crtEnabled);
      printLine(`  CRT effect: ${state.crtEnabled ? 'ON' : 'OFF'}`, 'line-success');
    },

    history: () => {
      printLine('');
      state.history.slice(-20).forEach((cmd, i) => {
        printLine(`  ${String(i + 1).padStart(4)}  ${cmd}`, 'line-dim');
      });
      printLine('');
    },

    whoami: () => {
      printLine('  alet@nyc -- visitor', 'line-info');
    },

    date: () => {
      printLine(`  ${new Date().toString()}`, 'line-info');
    },

    uptime: () => {
      const elapsed = Math.floor((Date.now() - state.sessionStart) / 1000);
      const mins = Math.floor(elapsed / 60);
      const secs = elapsed % 60;
      printLine(`  Session uptime: ${mins}m ${secs}s`, 'line-info');
    },

    neofetch: () => {
      const isMobile = window.innerWidth < 600;
      const logo = isMobile ? ASCII_SMALL : ASCII_LOGO;
      const logoLines = logo.split('\n').filter(l => l);
      const info = [
        `OS:       AletOS v2.6.0`,
        `Host:     alet@nyc`,
        `Kernel:   intention.core`,
        `Uptime:   ${Math.floor((Date.now() - state.sessionStart) / 60000)}m`,
        `Shell:    terminal.js v1.0`,
        `Theme:    ${state.themeNames[state.themeIndex]}`,
        `CRT:      ${state.crtEnabled ? 'ON' : 'OFF'}`,
        `Terminal: ${window.innerWidth}x${window.innerHeight}`,
        `CPU:      Neural-Optimized`,
        `Memory:   Consciousness Buffer`
      ];

      printLine('');
      const maxLines = Math.max(logoLines.length, info.length);
      for (let i = 0; i < maxLines; i++) {
        const left = (logoLines[i] || '').padEnd(50);
        const right = info[i] || '';
        if (i < logoLines.length) {
          printLine(left, 'line-ascii');
        }
        if (right) {
          printLine(`${''.padEnd(4)}${right}`, 'line-info');
        }
      }
      printLine('');
    },

    matrix: () => {
      printLine('');
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*';
      for (let i = 0; i < 15; i++) {
        let line = '  ';
        for (let j = 0; j < 60; j++) {
          line += Math.random() > 0.7 ? chars[Math.floor(Math.random() * chars.length)] : ' ';
        }
        printLine(line, 'line-success');
      }
      printLine('');
      printLine('  "Wake up, Neo..." Just kidding. You\'re already awake.', 'line-dim');
      printLine('');
    },

    easter: () => {
      const eggs = [
        [
          '',
          '  You found an easter egg!',
          '',
          '  Hidden commands:',
          '  - "ls -a" to see hidden files',
          '  - "cat .secrets" for hidden wisdom',
          '  - "matrix" for a nostalgic moment',
          '  - "fortune" for random wisdom',
          '  - "cow" for ASCII art',
          '  - "sudo" for a surprise',
          '  - "vim" for truth',
          ''
        ]
      ];
      printLines(eggs[0], 'line-accent');
    },

    fortune: () => {
      const fortunes = [
        '"The best music is never in your feed." -- Alet Viegas',
        '"Intentional listening is a superpower."',
        '"The future of music isn\'t louder. It\'s deeper."',
        '"Digital is convenient. Physical is meaningful."',
        '"The Gospel will be Coded, not just Canonized."',
        '"Transparency isn\'t a marketing strategy. It\'s a survival strategy."',
        '"Every stream should be an investment."',
        '"Own Your Masters. Keep 100% of Your Streaming Money."',
        '"Stop letting algorithms pick your mood."',
        '"The algorithm doesn\'t know about the song that made you cry at 3am."'
      ];
      printLine('');
      printLine(`  ${fortunes[Math.floor(Math.random() * fortunes.length)]}`, 'line-accent');
      printLine('');
    },

    cow: () => {
      printLines([
        '',
        '   ^__^',
        '   (oo)\\_______',
        '   (__)\\       )\\/\\',
        '       ||----w |',
        '       ||     ||',
        '',
        '  "Listen with intent. Moo with equity."',
        ''
      ], 'line-info');
    },

    sudo: (args) => {
      printLines([
        '',
        '  [sudo] password for visitor: ********',
        '  visitor is not in the sudoers file.',
        '  This incident has been reported to Alet.',
        '',
        '  Just kidding. But seriously, nice try.',
        ''
      ], 'line-error');
    },

    vim: () => {
      printLines([
        '',
        '  You opened vim.',
        '  You can never leave.',
        '',
        '  (Just kidding. Press ESC, then :q!)',
        '  (Or better yet, just use this terminal.)',
        ''
      ], 'line-dim');
    },

    exit: () => {
      printLines([
        '',
        '  You can\'t exit the future.',
        '  But you can email hello@minyvinyl.com',
        '  to continue the conversation IRL.',
        '',
        '  "The future is intentional."',
        ''
      ], 'line-dim');
    },

    // Catch-all for unknown commands
    _unknown: (cmd) => {
      printLine(`  command not found: ${cmd}`, 'line-error');
      printLine('  Type "help" for available commands.', 'line-dim');
    }
  };

  // ---- Command Dispatcher ----
  function executeCommand(input) {
    const trimmed = input.trim();
    if (!trimmed) return;

    // Track for agent detection
    state.inputHistory.push(trimmed);
    state.commandTimestamps.push(Date.now());

    // Track for history
    state.history.push(trimmed);
    state.historyIndex = state.history.length;

    // Echo the command
    printPromptEcho(trimmed);

    // AI mode handling
    if (state.aiMode) {
      if (trimmed.toLowerCase() === 'exit' || trimmed.toLowerCase() === 'quit') {
        state.aiMode = false;
        updatePrompt();
        printLine('  Exited AI chat mode.', 'line-dim');
        return;
      }
      printLine('');
      printLine(`  [YOU] ${trimmed}`, 'line-ai-prompt');
      printLine('');
      const response = AIChat.ask(trimmed);
      printLines(response, 'line-ai');
      printLine('');
      return;
    }

    // Parse command
    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1).join(' ');

    // Check for agent-like rapid-fire commands
    const recentTimestamps = state.commandTimestamps.slice(-5);
    if (recentTimestamps.length >= 5) {
      const avgInterval = (recentTimestamps[4] - recentTimestamps[0]) / 4;
      if (avgInterval < 100) { // Less than 100ms between commands
        const lines = AIChat.agentResponse();
        printLines(lines, 'line-error');
        return;
      }
    }

    // Dispatch
    if (commands[cmd]) {
      commands[cmd](args);
    } else {
      // Check for common aliases
      const aliases = {
        'dir': 'ls',
        'type': 'cat',
        'more': 'cat',
        'less': 'cat',
        'man': 'help',
        'info': 'about',
        'echo': null,
        'rm': null,
        'mv': null,
        'cp': null,
        'touch': null,
        'mkdir': null,
        'wget': null,
        'curl': null,
        'ssh': null
      };

      if (cmd in aliases) {
        if (aliases[cmd]) {
          commands[aliases[cmd]](args);
        } else {
          printLine(`  ${cmd}: operation not permitted in read-only terminal`, 'line-error');
          printLine('  This is a portfolio site, not a real shell. Nice try though.', 'line-dim');
        }
      } else {
        commands._unknown(cmd);
      }
    }
  }

  // ---- Tab Autocomplete ----
  const autocompleteList = [
    'help', 'about', 'projects', 'resume', 'links', 'contact',
    'blog ls', 'blog read', 'blog search', 'blog categories', 'blog tags',
    'ai', 'clear', 'cls', 'theme', 'crt', 'history', 'whoami', 'date',
    'uptime', 'neofetch', 'matrix', 'easter', 'fortune', 'cow', 'sudo',
    'ls', 'cd', 'cat', 'pwd', 'tree', 'find', 'grep', 'mail', 'exit',
    'blog read intentional-listening',
    'blog read fair-play-manifesto',
    'blog read future-of-music-2035',
    'blog read building-in-public',
    'blog read nfc-revolution',
    'blog read gospel-music-intelligence',
    'cat about.txt', 'cat resume.txt', 'cat links.txt', 'cat .secrets',
    'cd projects', 'cd blog', 'cd ~', 'cd ..',
    'ls -a'
  ];

  function autocomplete(input) {
    if (!input) return null;
    const lower = input.toLowerCase();
    const matches = autocompleteList.filter(c => c.toLowerCase().startsWith(lower));
    if (matches.length === 1) return matches[0];
    if (matches.length > 1) {
      // Find common prefix
      let prefix = matches[0];
      for (const match of matches) {
        while (!match.toLowerCase().startsWith(prefix.toLowerCase())) {
          prefix = prefix.slice(0, -1);
        }
      }
      if (prefix.length > input.length) return prefix;
      // Show all options
      printPromptEcho(input);
      printLine('');
      matches.forEach(m => printLine(`  ${m}`, 'line-dim'));
      printLine('');
      return null;
    }
    return null;
  }

  // ---- Event Handlers ----
  cmdInput.addEventListener('keydown', (e) => {
    switch (e.key) {
      case 'Enter':
        e.preventDefault();
        const value = cmdInput.value;
        cmdInput.value = '';
        executeCommand(value);
        break;

      case 'ArrowUp':
        e.preventDefault();
        if (state.historyIndex > 0) {
          state.historyIndex--;
          cmdInput.value = state.history[state.historyIndex] || '';
        }
        break;

      case 'ArrowDown':
        e.preventDefault();
        if (state.historyIndex < state.history.length - 1) {
          state.historyIndex++;
          cmdInput.value = state.history[state.historyIndex] || '';
        } else {
          state.historyIndex = state.history.length;
          cmdInput.value = '';
        }
        break;

      case 'Tab':
        e.preventDefault();
        const completed = autocomplete(cmdInput.value);
        if (completed) cmdInput.value = completed;
        break;

      case 'l':
        if (e.ctrlKey) {
          e.preventDefault();
          clearOutput();
        }
        break;

      case 'c':
        if (e.ctrlKey) {
          e.preventDefault();
          if (state.aiMode) {
            state.aiMode = false;
            updatePrompt();
            printLine('^C', 'line-dim');
            printLine('  Exited AI chat mode.', 'line-dim');
          } else {
            printLine(`${promptEl.textContent}${cmdInput.value}^C`, 'line-dim');
            cmdInput.value = '';
          }
        }
        break;
    }
  });

  // Keep focus on input
  document.addEventListener('click', (e) => {
    if (!e.target.closest('a') && !e.target.closest('button')) {
      cmdInput.focus();
    }
  });

  // Header controls
  $('btn-crt').addEventListener('click', () => commands.crt());
  $('btn-theme').addEventListener('click', () => commands.theme());
  $('btn-sound').addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    $('btn-sound').classList.toggle('active', state.soundEnabled);
    printLine(`  Sound: ${state.soundEnabled ? 'ON' : 'OFF'}`, 'line-success');
  });

  // Mobile command bar
  document.querySelectorAll('#mobile-bar button').forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.dataset.cmd;
      if (cmd) executeCommand(cmd);
      cmdInput.focus();
    });
  });

  // Update prompt for AI mode
  const origUpdatePrompt = updatePrompt;
  updatePrompt = function() {
    if (state.aiMode) {
      promptEl.textContent = 'ai> ';
      promptEl.style.color = 'var(--info)';
    } else {
      promptEl.style.color = '';
      origUpdatePrompt();
    }
  };

  // CRT button initial state
  $('btn-crt').classList.add('active');

  // ---- Initialize ----
  BlogSystem.seedPosts();
  runBootSequence();

})();
