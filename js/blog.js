/* ============================================================
   BLOG SYSTEM
   Markdown-based blog with categories, tags, and search
   ============================================================ */

const BlogSystem = (() => {
  // Blog post storage
  const posts = [];

  // Register a blog post
  function addPost(post) {
    posts.push({
      slug: post.slug,
      title: post.title,
      date: post.date,
      category: post.category || 'uncategorized',
      tags: post.tags || [],
      excerpt: post.excerpt || '',
      content: post.content,
      author: post.author || 'Alet Viegas',
      readTime: Math.ceil(post.content.split(/\s+/).length / 200) + ' min read'
    });

    // Register in filesystem
    const fileName = `${post.slug}.md`;
    FileSystem.addFile(`/home/alet/blog/${fileName}`, post.content);
  }

  // List all posts (optionally filtered)
  function list(filter) {
    let filtered = [...posts].sort((a, b) => new Date(b.date) - new Date(a.date));

    if (filter) {
      const lowerFilter = filter.toLowerCase();
      filtered = filtered.filter(p =>
        p.category.toLowerCase() === lowerFilter ||
        p.tags.some(t => t.toLowerCase() === lowerFilter) ||
        p.title.toLowerCase().includes(lowerFilter)
      );
    }

    return filtered;
  }

  // Get a single post by slug
  function get(slug) {
    return posts.find(p => p.slug === slug || p.slug === slug.replace('.md', ''));
  }

  // Get all categories
  function categories() {
    const cats = {};
    posts.forEach(p => {
      cats[p.category] = (cats[p.category] || 0) + 1;
    });
    return cats;
  }

  // Get all tags
  function tags() {
    const t = {};
    posts.forEach(p => {
      p.tags.forEach(tag => {
        t[tag] = (t[tag] || 0) + 1;
      });
    });
    return t;
  }

  // Search posts
  function search(query) {
    const q = query.toLowerCase();
    return posts.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.content.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    ).sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  // Format a post listing for terminal display
  function formatListing(postList) {
    if (postList.length === 0) {
      return ['  No posts found.', ''];
    }

    const lines = [];
    lines.push('');
    lines.push('  DATE          CATEGORY        TITLE');
    lines.push('  ' + '-'.repeat(62));

    postList.forEach(p => {
      const date = p.date.padEnd(14);
      const cat = p.category.padEnd(16);
      lines.push(`  ${date}${cat}${p.title}`);
    });

    lines.push('');
    lines.push(`  ${postList.length} post(s) found. Use: blog read <slug> to read a post.`);
    lines.push('');
    return lines;
  }

  // Format a single post for terminal display
  function formatPost(post) {
    if (!post) return ['  Post not found. Use: blog ls to list available posts.'];

    const lines = [];
    lines.push('');
    lines.push('  ' + '='.repeat(62));
    lines.push(`  ${post.title.toUpperCase()}`);
    lines.push('  ' + '='.repeat(62));
    lines.push(`  Author: ${post.author}  |  ${post.date}  |  ${post.readTime}`);
    lines.push(`  Category: ${post.category}  |  Tags: ${post.tags.join(', ')}`);
    lines.push('  ' + '-'.repeat(62));
    lines.push('');

    // Simple markdown-to-text rendering
    const contentLines = post.content.split('\n');
    contentLines.forEach(line => {
      // Headers
      if (line.startsWith('### ')) {
        lines.push(`  --- ${line.slice(4).toUpperCase()} ---`);
      } else if (line.startsWith('## ')) {
        lines.push('');
        lines.push(`  == ${line.slice(3).toUpperCase()} ==`);
        lines.push('');
      } else if (line.startsWith('# ')) {
        lines.push(`  ${line.slice(2).toUpperCase()}`);
      }
      // Lists
      else if (line.match(/^\s*[-*]\s/)) {
        lines.push(`  ${line.trim()}`);
      }
      // Blockquotes
      else if (line.startsWith('>')) {
        lines.push(`    | ${line.slice(1).trim()}`);
      }
      // Code blocks
      else if (line.startsWith('```')) {
        lines.push('  ' + '-'.repeat(40));
      }
      // Bold/italic cleanup
      else {
        let cleaned = line
          .replace(/\*\*(.*?)\*\*/g, '$1')
          .replace(/\*(.*?)\*/g, '$1')
          .replace(/`(.*?)`/g, '$1');
        lines.push(`  ${cleaned}`);
      }
    });

    lines.push('');
    lines.push('  ' + '='.repeat(62));
    lines.push('');
    return lines;
  }

  // ---- SEED BLOG POSTS ----
  function seedPosts() {
    addPost({
      slug: 'intentional-listening',
      title: 'Intentional Listening is a Superpower',
      date: '2025-02-10',
      category: 'philosophy',
      tags: ['music', 'mindfulness', 'streaming', 'culture'],
      excerpt: 'Why choosing what you listen to matters more than ever.',
      content: `# Intentional Listening is a Superpower

Streaming has turned music into background noise. Algorithms decide what you hear based on data, not soul. We scroll through infinite playlists curated by machines that optimize for engagement, not enlightenment.

## The Problem With Autoplay

Every time you let an algorithm choose your next song, you surrender a tiny piece of your identity. Your taste becomes a reflection of what's popular, not what moves you. The algorithm doesn't know about the song that made you cry at 3am. It doesn't understand why that vinyl record from 1997 changed your life.

## The MINY Approach

We believe in curating with purpose. When you build a MINY Mixtape, every track is a choice. Every selection is intentional. And every stream becomes an investment in the artist who made it.

### What This Looks Like In Practice

- You choose the music, not the algorithm
- Your mixtape reflects YOUR story
- 100% of your intent fuels the artist
- Physical collectibles bridge the digital gap

## The Future is Physical Again

The pendulum is swinging back. People want to hold their music. They want the ritual of placing a needle on a record, or tapping an NFC chip to unlock something real. Digital is convenient. Physical is meaningful.

> "The best music is never in your feed." -- Alet Viegas

## Join the Movement

5,000+ curators have already made the switch. They're building mixtapes that mean something. They're funding artists directly. They're choosing intentional listening over algorithmic surrender.

The future of music isn't about more streams. It's about better ones.`
    });

    addPost({
      slug: 'fair-play-manifesto',
      title: 'Fair-Play 2.0: The Anti-Label Manifesto',
      date: '2025-01-28',
      category: 'business',
      tags: ['music-industry', 'artists', 'equity', 'fair-play'],
      excerpt: 'Why we built the opposite of a record deal.',
      content: `# Fair-Play 2.0: The Anti-Label Manifesto

The music industry has a dirty secret: the standard record deal is designed to keep artists poor. We built the opposite.

## The Label Trap

Traditional labels take 80% of your royalties, lock your masters for the life of copyright, hide fees in recoupment clauses, strip your creative control, and offer no exit. This isn't a partnership -- it's indentured servitude with a marketing budget.

## What Fair-Play 2.0 Changes

We rewrote the rules:

- **100% Streaming Revenue** -- from Day 0, not after recoupment
- **18-Month Ownership Limit** -- then your catalog reverts to YOU
- **65% Sync Revenue** -- up front, not buried in sub-clauses
- **$5k Hard-Cap Budget** -- fully transparent, fully auditable
- **Dashboard + Audit Clause** -- you see every dollar, every stream

## The 4-Step Process

1. **Green-Light & Budget Lock** -- We agree on scope, lock the budget
2. **Blast-Off Campaign** -- 90-day marketing push, content creation, PR
3. **Reversion or Buy-Back** -- At 18 months, you get your catalog back
4. **Lifetime Upside** -- Any success beyond the term is 100% yours

## Why We Do This

Because the future of music needs artists who own their work. Because creativity shouldn't require poverty. Because the best deal is the one where both sides win.

> "Own Your Masters. Keep 100% of Your Streaming Money. Launch Faster."

If you're an artist ready to own your future, this is your term sheet. No fine print. No gotchas. Just music.`
    });

    addPost({
      slug: 'future-of-music-2035',
      title: 'The Soul\'s Algorithm: Music in 2035',
      date: '2025-02-05',
      category: 'futurism',
      tags: ['AI', 'music', 'future', 'technology', 'neural'],
      excerpt: 'Neural symphonies, consciousness share, and the gospel of code.',
      content: `# The Soul's Algorithm: Music in 2035

What if the next decade isn't about streaming wars, but about neural symphonies? Not about market share, but about consciousness share?

## Beyond the Algorithm

In 2014, a confidential memo outlined the future of music. It predicted streaming dominance, catalog wars, and the death of physical. It was only half the story.

The other half is happening now: the convergence of AI, neuroscience, and ancient musical traditions into something we don't yet have words for.

## Five Predictions

### 1. Brain-Computer Music Interfaces
By 2030, we'll have non-invasive BCIs that compose music from neural patterns. Your emotions become the instrument. Your consciousness becomes the concert hall.

### 2. AI as Collaborator, Not Creator
The winning model isn't AI replacing artists. It's AI amplifying human creativity. Think of it as a co-writer that never sleeps, never judges, and remembers every melody you've ever hummed.

### 3. Physical-Digital Convergence
NFC, AR, and spatial audio will merge physical objects with infinite digital experiences. A single vinyl record becomes a portal to a living, evolving artistic universe.

### 4. The Gospel Will Be Coded
Sacred music will undergo a renaissance powered by technology. Imagine parables rendered in spatial audio, prayers that respond to your heart rate, worship experiences that adapt in real-time.

### 5. Ownership Returns to Artists
Blockchain, smart contracts, and platforms like MINY will make the label model obsolete. Artists will own 100% of their work by default. The middleman era ends.

## The Thesis

The future of music isn't louder. It's deeper. It's not about more content -- it's about more consciousness. The algorithm will learn to feel, but only because artists taught it how.

> "The Gospel will be Coded, not just Canonized."

This is the thesis behind Quantum Mixtape -- a book about the future that's already arriving.`
    });

    addPost({
      slug: 'building-in-public',
      title: 'Building in Public: Why Transparency Wins',
      date: '2025-01-15',
      category: 'entrepreneurship',
      tags: ['startups', 'transparency', 'building', 'NYC'],
      excerpt: 'Lessons from building MINY in the open.',
      content: `# Building in Public: Why Transparency Wins

Every metric. Every failure. Every pivot. We share it all. Here's why.

## The Old Way is Dead

The startup playbook used to say: stay in stealth mode, reveal nothing, launch with a bang. That playbook was written for a world where information was scarce and trust was cheap.

Today, information is infinite and trust is the most expensive commodity. Building in stealth signals fear, not strategy.

## What We Share

- **Revenue numbers** -- real ones, not vanity metrics
- **Failed experiments** -- what didn't work and why
- **Decision frameworks** -- how we think about problems
- **Artist feedback** -- unfiltered, unedited
- **Roadmap** -- where we're going and how fast

## What Happens When You're Transparent

1. Artists trust you faster (they've seen your track record)
2. Investors understand your thinking (not just your pitch)
3. Competitors can see your playbook (but can't execute your vision)
4. Your team stays accountable (no hiding behind closed doors)
5. Your community becomes your moat (they're invested in your story)

## The NYC Advantage

Building in New York means building in public by default. The city doesn't let you hide. Every coffee meeting is a pitch. Every subway ride is a networking event. The energy is relentless, and it forces clarity.

Manhattan taught me: if you can't explain it in 30 seconds on a noisy street corner, you don't understand it well enough.

## The Takeaway

Transparency isn't a marketing strategy. It's a survival strategy. In a world drowning in noise, the clearest signal wins. Be the signal.`
    });

    addPost({
      slug: 'nfc-revolution',
      title: 'The NFC Revolution: Physical Meets Digital',
      date: '2025-02-01',
      category: 'technology',
      tags: ['NFC', 'physical-digital', 'collectibles', 'innovation'],
      excerpt: 'How a tiny chip is bridging the gap between atoms and bits.',
      content: `# The NFC Revolution: Physical Meets Digital

A chip smaller than a grain of rice is about to change how we interact with music, art, and commerce. Here's what we've learned building MINY.

## What NFC Actually Does

Near Field Communication lets you tap a physical object with your phone and instantly access digital content. No app download. No QR code scanning. No friction. Just tap and experience.

## Why Physical-Digital Matters

The internet gave us infinite access and zero ownership. Streaming gave us every song and no connection. Social media gave us every artist and no intimacy.

NFC bridges these gaps:

- **Ownership** -- You hold something real
- **Scarcity** -- Limited editions create value
- **Discovery** -- Tap to unlock hidden content
- **Connection** -- Direct line to the artist
- **Ritual** -- The act of tapping is intentional

## What We've Built

MINY collectibles are NFC-enabled physical objects (vinyl, t-shirts, devotionals) that unlock:

- Playlists and unreleased tracks
- Voice notes from the artist
- Behind-the-scenes content
- Exclusive community access
- Streaming royalty participation

## The Numbers

Our Mystery Merch drop -- a limited-edition NFC t-shirt at $199 -- sold with a 92% repeat purchase rate. That's not a product metric. That's a relationship metric.

## What's Next

Spatial audio triggered by physical location. AR layers on physical collectibles. NFC-enabled concert experiences. The physical world is becoming programmable, and music is the first use case.

> "Digital is convenient. Physical is meaningful."

The future isn't either/or. It's both, bridged by a chip you can barely see.`
    });

    addPost({
      slug: 'gospel-music-intelligence',
      title: 'Gospel Music: The Most Undervalued Market in Music',
      date: '2025-01-20',
      category: 'research',
      tags: ['gospel', 'market-research', 'music-industry', 'data'],
      excerpt: '31,900% growth in YouTube searches. Here\'s what the data says.',
      content: `# Gospel Music: The Most Undervalued Market in Music

While the industry chases hip-hop streams and pop virality, gospel music is quietly becoming the most strategic investment in the catalog.

## The Data

- **31,900% increase** in YouTube searches for gospel music
- Consistent growth in touring demand across secondary markets
- Underserved by streaming algorithms (low playlist penetration)
- Deep community engagement (highest per-capita spending)
- Cross-generational appeal (unlike most genre bubbles)

## Why Labels Are Missing This

Traditional A&R looks for viral moments. Gospel artists build congregations. The metrics don't translate to standard dashboards, so the opportunity gets ignored.

But here's what the data actually shows: gospel listeners buy more physical product, attend more live events, and maintain loyalty for decades. They don't follow trends -- they follow testimony.

## The MINY Gospel Strategy

We're building a Gospel catalog with artists who lead with testimony and tour-ready stories:

- **Up to $8,900** in funded studio sessions per artist
- **Story-first marketing**: testimony and family narrative
- **Lyric & worship acceleration** within 24 hours
- **Tour demand intelligence** to book the right cities

## Gospel Market Intelligence Report 2026

Our GMI Report covers:
- Artist performance clusters and growth trajectories
- Strategic investment signals by region
- Sync licensing opportunities in faith-based media
- Interactive D3.js visualizations of the market

## The Thesis

Gospel music isn't a niche. It's a foundation. And the builders who recognize this now will own the most resilient catalog in the industry.

> "The Gospel will be Coded, not just Canonized."

This isn't about religion. It's about recognizing where the deepest human connection meets the most undervalued market opportunity.`
    });
  }

  return { addPost, list, get, categories, tags, search, formatListing, formatPost, seedPosts };
})();
