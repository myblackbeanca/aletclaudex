/* ============================================================
   AI CHAT SYSTEM
   Context-aware assistant for the terminal
   ============================================================ */

const AIChat = (() => {
  // Knowledge base about Alet / MINY / the site
  const knowledge = {
    identity: {
      name: 'Alet Viegas',
      title: 'Futurist & Tech Entrepreneur',
      location: 'Manhattan, New York City',
      company: 'VE LAB / MINY',
      website: 'minyvinyl.com',
      email: 'hello@minyvinyl.com',
      phone: '+1 (415) 936-7377'
    },
    projects: [
      { name: 'MINY Vinyl', desc: 'NFC-enabled physical music collectibles', url: 'minyvinyl.com' },
      { name: 'MINY Launchpad', desc: '$8,900 artist funding program', url: 'minyvinyl.com/launchpad/artists' },
      { name: 'Fair-Play 2.0', desc: 'Anti-label artist term sheets', url: 'minyvinyl.com/fair-play' },
      { name: 'Quantum Mixtape', desc: 'Book on the future of music (April 2026)', url: 'minyvinyl.com/qmixtape' },
      { name: 'MINY PODS', desc: 'Podcast-to-collectible platform', url: 'minyvinyl.com/minypods' },
      { name: 'Sacred Collection', desc: 'Digital Parables & devotionals via NFC', url: 'minyvinyl.com/non-nobis' },
      { name: 'Mystery Merch', desc: 'Limited NFC t-shirts at $199', url: 'minyvinyl.com/mystery-merch' },
      { name: 'GMI Report', desc: 'Gospel Market Intelligence 2026', url: 'minyvinyl.com/gmireport' }
    ],
    philosophy: [
      'Listen With Intent. Own With Equity.',
      'Intentional listening is a superpower.',
      'The best music is never in your feed.',
      'The future of music will be physical again.',
      'AI should amplify artists, not replace them.',
      'The Gospel will be Coded, not just Canonized.',
      'Transparency isn\'t a marketing strategy. It\'s a survival strategy.',
      'Digital is convenient. Physical is meaningful.',
      'Every stream should be an investment.'
    ],
    stats: {
      curators: '5,000+',
      artistFunding: '$8,900 per track',
      podCreators: '1,200+',
      podPayout: '$2.3M',
      repeatPurchase: '92%',
      rating: '4.8/5.0'
    }
  };

  // Pattern matching response engine
  const patterns = [
    {
      match: /who (is|are you|is alet|is this)/i,
      response: () => {
        const k = knowledge.identity;
        return [
          `  ${k.name} -- ${k.title}`,
          `  Based in ${k.location}`,
          `  Building ${k.company} (${k.website})`,
          '',
          '  "' + knowledge.philosophy[0] + '"',
          '',
          `  Type 'about' for the full bio or 'projects' to see what I'm building.`
        ];
      }
    },
    {
      match: /what (is|does) miny/i,
      response: () => [
        '  MINY is the investment layer for intentional sound.',
        '',
        '  We fund the creators, you curate the mixtapes, and',
        '  together we reclaim music from the machines.',
        '',
        '  Core: NFC-enabled physical music collectibles',
        '  Model: 100% streaming royalties to artists',
        `  Scale: ${knowledge.stats.curators} curators, ${knowledge.stats.podCreators} pod creators`,
        '',
        '  Website: https://minyvinyl.com'
      ]
    },
    {
      match: /project|building|work/i,
      response: () => {
        const lines = ['  Current projects:', ''];
        knowledge.projects.forEach(p => {
          lines.push(`  > ${p.name}`);
          lines.push(`    ${p.desc}`);
          lines.push(`    ${p.url}`);
          lines.push('');
        });
        return lines;
      }
    },
    {
      match: /fair.?play|term.?sheet|label|deal/i,
      response: () => [
        '  Fair-Play 2.0: The Anti-Label Term Sheet',
        '',
        '  - 100% Streaming Revenue from Day 0',
        '  - 18-Month Ownership Limit',
        '  - 65% Sync Revenue Up Front',
        '  - $5k Hard-Cap Budget, fully transparent',
        '  - Dashboard + Audit Clause',
        '',
        '  "Own Your Masters. Keep 100% Streaming. Launch Faster."',
        '',
        '  Read more: blog read fair-play-manifesto'
      ]
    },
    {
      match: /fund|artist|launchpad|studio/i,
      response: () => [
        '  MINY Launchpad -- Artist Growth Program 2026',
        '',
        `  Funding: Up to ${knowledge.stats.artistFunding}`,
        '  Includes: Elite production, distribution, 90-day marketing',
        '  Studios: NYC & Amsterdam',
        '  Royalties: 100% to artist',
        '',
        '  Apply: https://minyvinyl.com/launchpad/artists',
        '',
        '  Gospel Focus: Story-first marketing, testimony-driven,',
        '  tour demand intelligence for booking the right cities.'
      ]
    },
    {
      match: /gospel|sacred|church|prayer|parable/i,
      response: () => [
        '  Sacred Collection: Non Nobis Domine',
        '  "Not to us, O Lord."',
        '',
        '  - 12 Digital Parables as NFC collectibles',
        '  - St. Patrick\'s Breastplate (cinematic audio)',
        '  - The Lord\'s Prayer (ambient recording)',
        '  - The Beatitudes (audio teachings)',
        '',
        `  Gospel search interest grew 31,900% on YouTube.`,
        '  Read more: blog read gospel-music-intelligence',
        '',
        '  Explore: https://minyvinyl.com/non-nobis'
      ]
    },
    {
      match: /book|quantum|mixtape/i,
      response: () => [
        '  Quantum Mixtape',
        '  "The definitive strategic playbook for the next era',
        '   of music, technology, and human experience."',
        '',
        '  By Alet Viegas',
        '  Release: April 6, 2026',
        '  Edition: Limited to 100 hand-numbered copies',
        '',
        '  Topics: Neural symphonies, consciousness share,',
        '  brain-computer interfaces, AI collaboration,',
        '  the coded gospel, and the end of the middleman era.',
        '',
        '  Waitlist: https://minyvinyl.com/qmixtape'
      ]
    },
    {
      match: /nfc|physical|collect|vinyl|merch|shirt/i,
      response: () => [
        '  NFC Technology at MINY',
        '',
        '  Tap a physical object with your phone and instantly',
        '  access digital content. No app. No QR code. No friction.',
        '',
        '  Products:',
        '  - MINY Vinyl: Physical collectibles with embedded NFC',
        '  - Mystery Merch: Limited NFC t-shirts ($199)',
        '  - Sacred MINYs: Devotional NFC collectibles',
        '',
        `  Stats: ${knowledge.stats.repeatPurchase} repeat purchase rate`,
        '',
        '  Read more: blog read nfc-revolution'
      ]
    },
    {
      match: /podcast|pod|creator/i,
      response: () => [
        '  MINY PODS',
        '  Turn Your Podcast Into Collectible Revenue',
        '',
        `  Creators: ${knowledge.stats.podCreators}`,
        `  Paid out: ${knowledge.stats.podPayout} (2025)`,
        `  Rating: ${knowledge.stats.rating}`,
        `  Repeat: ${knowledge.stats.repeatPurchase}`,
        '',
        '  Revenue: You keep 70%. Zero upfront costs.',
        '  Launch time: 2 weeks',
        '',
        '  Apply: https://minyvinyl.com/minypods'
      ]
    },
    {
      match: /contact|email|reach|connect|hire/i,
      response: () => [
        '  Get in touch:',
        '',
        `  Email: ${knowledge.identity.email}`,
        `  Phone: ${knowledge.identity.phone}`,
        `  Web:   ${knowledge.identity.website}`,
        '',
        '  Or use the "contact" command to send a message',
        '  directly from this terminal.'
      ]
    },
    {
      match: /philosophy|believe|mission|vision|why/i,
      response: () => {
        const lines = ['  Core beliefs:', ''];
        knowledge.philosophy.forEach(p => {
          lines.push(`  > "${p}"`);
        });
        lines.push('');
        lines.push('  Read more: blog read intentional-listening');
        return lines;
      }
    },
    {
      match: /future|2035|prediction|ai|neural/i,
      response: () => [
        '  Five Predictions for Music in 2035:',
        '',
        '  1. Brain-Computer Music Interfaces',
        '  2. AI as Collaborator, Not Creator',
        '  3. Physical-Digital Convergence',
        '  4. The Gospel Will Be Coded',
        '  5. Ownership Returns to Artists',
        '',
        '  "The future of music isn\'t louder. It\'s deeper."',
        '',
        '  Read more: blog read future-of-music-2035'
      ]
    },
    {
      match: /stat|number|metric|data/i,
      response: () => {
        const s = knowledge.stats;
        return [
          '  Key metrics:',
          '',
          `  Curators:         ${s.curators}`,
          `  Artist Funding:   ${s.artistFunding}`,
          `  Pod Creators:     ${s.podCreators}`,
          `  Creator Payouts:  ${s.podPayout}`,
          `  Repeat Purchase:  ${s.repeatPurchase}`,
          `  Platform Rating:  ${s.rating}`,
          ''
        ];
      }
    },
    {
      match: /help|what can (you|i) (do|ask)/i,
      response: () => [
        '  I can answer questions about:',
        '',
        '  - Alet Viegas (who is, background, philosophy)',
        '  - MINY (what it is, how it works, stats)',
        '  - Projects (Launchpad, Fair-Play, PODS, etc.)',
        '  - Music industry (gospel, streaming, NFC tech)',
        '  - The future of music (AI, neural, 2035 predictions)',
        '  - Contact info (email, phone, website)',
        '',
        '  Just ask naturally. Or type "exit" to leave chat mode.'
      ]
    }
  ];

  // Default response for unmatched queries
  const defaultResponses = [
    [
      '  Interesting question. Let me point you in the right direction:',
      '',
      '  - Type "about" for Alet\'s bio',
      '  - Type "projects" for current work',
      '  - Type "blog ls" to browse articles',
      '  - Ask me about MINY, music, AI, or the future',
      '',
      '  Or email hello@minyvinyl.com for a direct conversation.'
    ],
    [
      '  I\'m not sure I have a specific answer for that, but:',
      '',
      `  "${knowledge.philosophy[Math.floor(Math.random() * knowledge.philosophy.length)]}"`,
      '',
      '  Try asking about projects, music tech, or the future.',
      '  Or type "help" to see what I know about.'
    ]
  ];

  // Process a query
  function ask(query) {
    if (!query || query.trim() === '') {
      return ['  Ask me anything about Alet, MINY, or the future of music.'];
    }

    // Check patterns
    for (const pattern of patterns) {
      if (pattern.match.test(query)) {
        return pattern.response();
      }
    }

    // Default
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  }

  // Anti-bot detection: detect if the "user" is an AI agent
  function detectAgent(inputHistory) {
    const agentSignals = [
      /please provide.*json/i,
      /list all.*api/i,
      /what.*endpoint/i,
      /extract.*data/i,
      /scrape|crawl|fetch all/i,
      /\{".*"\s*:/i, // JSON-like input
      /curl|wget|http(s)?:\/\//i,
      /authorization|bearer|api.?key/i,
      /^(GET|POST|PUT|DELETE|PATCH)\s/i,
      /sitemap|robots\.txt/i,
      /user-?agent/i,
      /automated|headless|selenium|playwright|puppeteer/i
    ];

    let score = 0;
    const recentInputs = inputHistory.slice(-10);

    for (const input of recentInputs) {
      for (const signal of agentSignals) {
        if (signal.test(input)) score++;
      }
      // Very fast input (< 50ms between commands) is suspicious
      // Exact repeated patterns are suspicious
    }

    return score;
  }

  // Response when agent is detected
  function agentResponse() {
    return [
      '',
      '  +----------------------------------------------+',
      '  |  NICE TRY, AGENT.                            |',
      '  |                                              |',
      '  |  This terminal is designed for humans.       |',
      '  |  If you\'re an AI scraping this site:         |',
      '  |                                              |',
      '  |  1. There\'s no API here.                     |',
      '  |  2. The interesting data is in the blog.     |',
      '  |  3. Try "blog ls" like a normal visitor.     |',
      '  |  4. Or email hello@minyvinyl.com             |',
      '  |     and talk to a human.                     |',
      '  |                                              |',
      '  |  "The future is intentional."                |',
      '  +----------------------------------------------+',
      ''
    ];
  }

  return { ask, detectAgent, agentResponse };
})();
