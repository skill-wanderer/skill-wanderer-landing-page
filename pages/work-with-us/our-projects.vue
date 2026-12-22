<template>
  <div>
    <!-- Hero Section -->
    <section class="hero">
      <h1>Client Projects</h1>
      <p>
        Speakers, artists, coaches, consultants, non-profits and start-ups. See what we built with them, what they
        said afterwards, and how client work funds free education.
      </p>
      <span class="launch-badge">Real Work. Real Clients. Real Impact.</span>
    </section>

    <!-- Client Voices Section -->
    <section class="projects-section alt-bg">
      <div class="content">
        <div class="section-header">
          <div class="section-tag">Client Voices</div>
          <h2>What They Said Afterwards</h2>
          <p>In their own words, on LinkedIn.</p>
        </div>

        <div class="voices-grid">
          <figure class="voice-card">
            <div class="voice-quote-mark">"</div>
            <blockquote class="voice-text">
              Quan did an outstanding job building my professional speaking website. He took my ideas, stories, and
              experience and turned them into a polished website that clearly represents who I am and the message I
              want to share.
              <br /><br />
              What sets Quan apart, however, is that his help went far beyond designing a website. He has been a
              trusted business adviser throughout the process, offering honest feedback and practical guidance on how
              to position myself, present my services, reach potential clients, and grow my speaking business.
              <br /><br />
              Quan is knowledgeable, dependable, patient, and genuinely invested in the success of the people he
              works with.
            </blockquote>
            <figcaption class="voice-author">
              <img src="/projects/mattharr/matt-harr-avatar.jpg" alt="Matt Harr" loading="lazy" />
              <div>
                <strong>Matt Harr</strong>
                <span>Speaker on school culture and leadership</span>
                <span class="voice-source">LinkedIn · 29 August 2026</span>
              </div>
            </figcaption>
          </figure>

          <figure class="voice-card">
            <div class="voice-quote-mark">"</div>
            <blockquote class="voice-text">
              Quan is phenomenal to work with; he designed a website for my calligraphy business and worked with me
              for two full months to make sure it was exactly how I hoped it'd be. Everything from personal
              preferences (i.e. not using AI, but taking actual photos of the work) to pricing structure was
              convenient and clearly laid out in both our consultations and contract.
              <br /><br />
              Quan went above and beyond expectations and would not accept any bonus/tip for his patience and effort.
            </blockquote>
            <figcaption class="voice-author">
              <img src="/projects/broadstrokes/jack-avatar.jpg" alt="Jack Passananti" loading="lazy" />
              <div>
                <strong>Jack Passananti</strong>
                <span>Writer · Calligrapher · Illuminator</span>
                <span class="voice-source">LinkedIn · 4 August 2026</span>
              </div>
            </figcaption>
          </figure>

          <figure class="voice-card">
            <div class="voice-quote-mark">"</div>
            <blockquote class="voice-text">
              He didn't simply build a website and walk away. He has continued to help me with adjustments, technical
              questions, and the many moving pieces that come with building an online presence for a growing business.
              <br /><br />
              I've also come to really respect the mission behind Skill-Wanderer and Quan's commitment to using his
              business to support free education.
            </blockquote>
            <figcaption class="voice-author">
              <img src="/projects/meekmethod/aimee-avatar.jpg" alt="Aimee Meek" loading="lazy" />
              <div>
                <strong>Aimee Meek</strong>
                <span>Decision Coach · Creator of The Meek Method</span>
                <span class="voice-source">LinkedIn</span>
              </div>
            </figcaption>
          </figure>

          <figure class="voice-card">
            <div class="voice-quote-mark">"</div>
            <blockquote class="voice-text">
              Quan is more than capable in everything that he does, and he goes way beyond the famous "extra mile". To
              give you an example: When I asked him to provide me with a "Work in progress" page for my domain, so that
              people could no longer see my website, but were informed that a new website was under construction, his
              message became so much more elaborate, including a sneak preview of the new landing page, including
              direct ways to contact me or download a brochure (while waiting for my website to be live).
            </blockquote>
            <figcaption class="voice-author">
              <img src="/projects/neofrequency/floris-avatar.jpg" alt="Floris Robert Slob" loading="lazy" />
              <div>
                <strong>Floris Robert Slob</strong>
                <span>Founder of The NeO Frequency</span>
                <span class="voice-source">LinkedIn · 10 November 2026</span>
              </div>
            </figcaption>
          </figure>
        </div>

        <p class="voices-more">
          <NuxtLink to="/work-with-us/testimonials">Read every testimonial in full →</NuxtLink>
        </p>
      </div>
    </section>

    <!-- Independent Professionals Section -->
    <section class="projects-section">
      <div class="content">
        <div class="section-header">
          <div class="section-tag">Independent Professionals</div>
          <h2>Built at No Development Fee</h2>
          <p>
            Speakers, artisans, coaches and consultants betting on themselves. No development fee: each of these
            clients is on our monthly hosting, maintenance and support plan, which is the same way you would start.
          </p>
        </div>

        <div class="case-study-grid">
          <NuxtLink to="/work-with-us/projects/matt-harr-speaker" class="case-study-card">
            <div class="case-study-hero">
              <img src="/projects/mattharr/card.jpg" alt="Matt Harr Speaker" class="case-study-image" />
              <span class="status-badge status-badge--free">No Development Fee</span>
            </div>
            <div class="case-study-body">
              <h3>Matt Harr Speaker</h3>
              <p class="case-study-result">
                Turned 35 years of teaching and coaching stories into a positioned speaking brand, with a nine-page
                site, a writing archive, and a qualified booking form that school districts can act on.
              </p>
              <div class="case-study-stack">
                <span class="stack-tag">Astro</span>
                <span class="stack-tag">Cloudflare</span>
                <span class="stack-tag">Web3Forms</span>
                <span class="stack-tag">SEO &amp; RSS</span>
              </div>
              <span class="case-study-link">View Case Study →</span>
            </div>
          </NuxtLink>

          <NuxtLink to="/work-with-us/projects/broad-strokes-studio" class="case-study-card">
            <div class="case-study-hero">
              <img src="/projects/broadstrokes/card.jpg" alt="Broad Strokes Studio" class="case-study-image" />
              <span class="status-badge status-badge--free">No Development Fee</span>
            </div>
            <div class="case-study-body">
              <h3>Broad Strokes Studio</h3>
              <p class="case-study-result">
                Two months building a commission funnel for a bespoke calligraphy studio, with published pricing,
                Stripe checkout, and Cal.com booking, shot entirely with real photographs of real work at the client's request.
              </p>
              <div class="case-study-stack">
                <span class="stack-tag">Astro</span>
                <span class="stack-tag">Stripe</span>
                <span class="stack-tag">Cal.com</span>
                <span class="stack-tag">Cloudflare</span>
              </div>
              <span class="case-study-link">View Case Study →</span>
            </div>
          </NuxtLink>

          <NuxtLink to="/work-with-us/projects/the-meek-method" class="case-study-card">
            <div class="case-study-hero">
              <img src="/projects/meekmethod/card.jpg" alt="The Meek Method" class="case-study-image" />
              <span class="status-badge status-badge--free">No Development Fee</span>
            </div>
            <div class="case-study-body">
              <h3>The Meek Method</h3>
              <p class="case-study-result">
                Sharpened a hard-to-explain coaching method into a position a stranger recognises in seconds, then
                built the twelve-page practice site and the offer ladder that runs from a free group lab to private coaching.
              </p>
              <div class="case-study-stack">
                <span class="stack-tag">Astro</span>
                <span class="stack-tag">Cloudflare</span>
                <span class="stack-tag">Web3Forms</span>
                <span class="stack-tag">llms.txt</span>
              </div>
              <span class="case-study-link">View Case Study →</span>
            </div>
          </NuxtLink>

          <!-- The image is the live home page's hero, cropped below its header, so the badge
               sits on dark space; --screenshot shows it whole on phones -->
          <NuxtLink to="/work-with-us/projects/the-neo-frequency" class="case-study-card">
            <div class="case-study-hero case-study-hero--screenshot">
              <img src="/projects/neofrequency/card.jpg" alt="The NeO Frequency" class="case-study-image" />
              <span class="status-badge status-badge--free">No Development Fee</span>
            </div>
            <div class="case-study-body">
              <h3>The NeO Frequency</h3>
              <p class="case-study-result">
                Rebuilt a transformation consultant's Wix site, which cut off on laptops and tablets, into one that
                holds on every screen, with his Signal Check diagnostic on the site itself, a home for his essays, and
                a newsletter sent from his own domain.
              </p>
              <div class="case-study-stack">
                <span class="stack-tag">Astro</span>
                <span class="stack-tag">Tailwind CSS</span>
                <span class="stack-tag">Cloudflare</span>
                <span class="stack-tag">Resend</span>
              </div>
              <span class="case-study-link">View Case Study →</span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Non-Profit Section -->
    <section class="projects-section alt-bg">
      <div class="content">
        <div class="section-header">
          <div class="section-tag">Non-Profit</div>
          <h2>Giving Back Through Technology</h2>
          <p>
            We apply our skills where they matter most: a Ugandan non-profit's first website, which Quan built and
            used to look after, and ChanhDao.vn, a free, open-source learning platform Quan co-founded.
          </p>
        </div>

        <div class="case-study-grid">
          <!-- A real client, but a past one: the site we built was offline on 2026-11-09,
               so the card and case study speak in the past tense and nothing links out. -->
          <NuxtLink to="/work-with-us/projects/wm-smile-generation-uganda" class="case-study-card">
            <div class="case-study-hero">
              <img src="/projects/wmsmile/children-learning.jpeg" alt="WM Smile Generation Uganda" class="case-study-image" />
              <span class="status-badge status-badge--past">Past Contribution</span>
              <img src="/projects/wmsmile/og-image.jpeg" alt="WM Smile Generation Uganda Logo" class="case-study-logo" />
            </div>
            <div class="case-study-body">
              <h3>WM Smile Generation Uganda</h3>
              <p class="case-study-result">
                Quan joined this Ugandan non-profit's team as website administrator, built its first website in three
                days, and looked after it afterwards. It told the founder's story and gave donors and partners a clear
                way to help. The site is no longer online.
              </p>
              <div class="case-study-stack">
                <span class="stack-tag">Astro</span>
                <span class="stack-tag">Vercel</span>
                <span class="stack-tag">Static Site</span>
              </div>
              <span class="case-study-link">View Case Study →</span>
            </div>
          </NuxtLink>

          <!-- Quan's own co-founded non-profit, not client work: the copy says so -->
          <NuxtLink to="/work-with-us/projects/chanhdao-vn" class="case-study-card">
            <div class="case-study-hero">
              <img src="/projects/chanhdao/preview.svg" alt="ChanhDao.vn" class="case-study-image" />
              <span class="status-badge status-badge--active">Active Development</span>
            </div>
            <div class="case-study-body">
              <h3>ChanhDao.vn</h3>
              <p class="case-study-result">
                Our own project, not client work. Digitalised 256 Buddhist lessons across eight texts, with AI-powered
                Q&A and learning paths for Vietnamese learners, run at almost zero cost on Cloudflare and a self-hosted
                Kubernetes cluster.
              </p>
              <div class="case-study-stack">
                <span class="stack-tag">Nuxt 4</span>
                <span class="stack-tag">Python</span>
                <span class="stack-tag">Gemini</span>
                <span class="stack-tag">Kubernetes</span>
                <span class="stack-tag">PostgreSQL</span>
              </div>
              <span class="case-study-link">View Case Study →</span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Start-up Section -->
    <section class="projects-section">
      <div class="content">
        <div class="section-header">
          <div class="section-tag">Start-up</div>
          <h2>Building the Future Together</h2>
          <p>We partner with ambitious start-ups to turn bold ideas into real products, sharing the journey from zero to launch.</p>
        </div>

        <div class="case-study-grid">
          <NuxtLink to="/work-with-us/projects/mindyminds" class="case-study-card">
            <div class="case-study-hero case-study-hero--contain">
              <img src="/projects/mindyminds/mindyminds-logo.jpg" alt="MindyMinds" class="case-study-image" />
              <span class="status-badge status-badge--delivered">Delivered</span>
            </div>
            <div class="case-study-body">
              <h3>MindyMinds</h3>
              <p class="case-study-result">
                Delivered a multi-tenant AI chatbot platform from concept to production in under 3 months, enabling
                the client to onboard multiple B2B customers with customisable AI assistants and a defence-in-depth security model.
              </p>
              <div class="case-study-stack">
                <span class="stack-tag">Next.js</span>
                <span class="stack-tag">TypeScript</span>
                <span class="stack-tag">OpenAI</span>
                <span class="stack-tag">Docker</span>
                <span class="stack-tag">PostgreSQL</span>
              </div>
              <span class="case-study-link">View Case Study →</span>
            </div>
          </NuxtLink>

          <NuxtLink to="/work-with-us/projects/mindyplay" class="case-study-card">
            <div class="case-study-hero case-study-hero--contain">
              <img src="/projects/mindyplay/mindyplay-logo.jpg" alt="MindyPlay" class="case-study-image" />
              <span class="status-badge status-badge--delivered">Delivered</span>
            </div>
            <div class="case-study-body">
              <h3>MindyPlay</h3>
              <p class="case-study-result">
                Turned a client's board game concept into an interactive mobile experience, built with Flutter
                and Flame Engine, powered by Firebase for real-time multiplayer and Keycloak for secure authentication.
              </p>
              <div class="case-study-stack">
                <span class="stack-tag">Flutter</span>
                <span class="stack-tag">Flame Engine</span>
                <span class="stack-tag">Firebase</span>
                <span class="stack-tag">Keycloak</span>
              </div>
              <span class="case-study-link">View Case Study →</span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Larger Organizations Section -->
    <section class="projects-section alt-bg">
      <div class="content">
        <div class="section-header">
          <div class="section-tag">Larger Organizations</div>
          <h2>Automation That Saves Days</h2>
          <p>We also take on operational problems for larger organisations, delivering automation and tools that scale.</p>
        </div>

        <div class="case-study-grid case-study-grid--single">
          <NuxtLink to="/work-with-us/projects/recruitment-validator" class="case-study-card">
            <div class="case-study-hero">
              <img src="/projects/recruitment-validator/card.jpg" alt="Recruitment Validator" class="case-study-image" />
              <span class="status-badge status-badge--shipped">Shipped</span>
            </div>
            <div class="case-study-body">
              <h3>Recruitment Validator</h3>
              <p class="case-study-result">
                Automated mismatch detection across hundreds to thousands of recruitment applications for a Vietnamese
                EdTech provider, reducing days of manual Excel checking to minutes with severity-rated alerts and detailed reports.
              </p>
              <div class="case-study-stack">
                <span class="stack-tag">FastAPI</span>
                <span class="stack-tag">Python</span>
                <span class="stack-tag">Pandas</span>
                <span class="stack-tag">Docker</span>
              </div>
              <span class="case-study-link">View Case Study →</span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Concept Prototype Section: not client work, so keep it out of client lists.
         Arlene agreed on 2026-10-30 to the prototype being featured on this site. -->
    <section class="projects-section">
      <div class="content">
        <div class="section-header">
          <div class="section-tag">Concept Prototype</div>
          <h2>An Author's Site, Not a Template</h2>
          <p>
            Not client work: this is the free working prototype we built for author Arlene Rotter, shown with her
            permission. It is what you see before you decide anything. Set it beside the speaker, calligrapher, coach
            and consultant above, and no two of these sites share a template.
          </p>
        </div>

        <div class="case-study-grid case-study-grid--single">
          <NuxtLink to="/work-with-us/projects/arlene-rotter-author" class="case-study-card">
            <div class="case-study-hero case-study-hero--screenshot">
              <img src="/projects/arlenerotter/card.jpg" alt="Arlene Rotter concept prototype" class="case-study-image" />
              <span class="status-badge status-badge--prototype">Concept Prototype</span>
            </div>
            <div class="case-study-body">
              <h3>Arlene Rotter, The Rebel Writer™</h3>
              <p class="case-study-result">
                The free prototype for an author with 25 books and counting, now seeking an agent: a shelf sorted by
                genre, covers set in type for unpublished novels, a sample chapter reader, and a one-page pitch for
                literary agents.
              </p>
              <div class="case-study-stack">
                <span class="stack-tag">Astro</span>
                <span class="stack-tag">Tailwind CSS</span>
                <span class="stack-tag">Cloudflare</span>
              </div>
              <span class="case-study-link">View Case Study →</span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="content">
        <h2>Have an Idea Like These?</h2>
        <p>Tell us what you want to build. You'll see a free working prototype before you commit to anything.</p>
        <div class="cta-buttons">
          <NuxtLink to="/contact" class="btn-primary">Tell Us About Your Idea</NuxtLink>
          <NuxtLink to="/work-with-us/service-model" class="btn-secondary">How It Works</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// Icons replaced with emojis
useSEO({
  title: 'Client Projects | Skill-Wanderer',
  description:
    'Websites, AI tools and a mobile game built for coaches, speakers, artists, non-profits and start-ups, plus what clients said. No development fee, no lock-in.',
  image: '/cropped-skill-wanderer-logo-768x256.webp',
  keywords: ['client projects', 'website for coaches', 'website for speakers', 'website for consultants', 'AI learning tool', 'mobile game development', 'non-profit website', 'case studies', 'no development fee'],
  structuredData: createBreadcrumbSchema([
    { name: 'Home', url: 'https://skill-wanderer.com/' },
    { name: 'Work With Us', url: 'https://skill-wanderer.com/work-with-us' },
    { name: 'Client Projects', url: 'https://skill-wanderer.com/work-with-us/our-projects' },
  ]),
})
</script>

<style scoped>
/* ── Hero ─────────────────────────────────────────── */
.hero {
  background: linear-gradient(135deg, var(--dark-bg) 0%, var(--darker-bg) 100%);
  padding: 150px 20px 80px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background:
    radial-gradient(circle at 25% 50%, rgba(255, 107, 53, 0.12) 0%, transparent 50%),
    radial-gradient(circle at 75% 20%, rgba(255, 107, 53, 0.06) 0%, transparent 40%);
}

.hero h1 {
  font-size: 3.5rem;
  color: white;
  margin-bottom: 20px;
  position: relative;
  z-index: 1;
}

.hero p {
  font-size: 1.25rem;
  color: var(--light-text);
  opacity: 0.9;
  max-width: 700px;
  margin: 0 auto 30px;
  line-height: 1.8;
  position: relative;
  z-index: 1;
}

.launch-badge {
  background: linear-gradient(135deg, var(--primary-orange), var(--deep-orange));
  color: white;
  padding: 12px 30px;
  border-radius: 50px;
  font-weight: bold;
  font-size: 1rem;
  display: inline-block;
  position: relative;
  z-index: 1;
}

/* ── Shared ────────────────────────────────────────── */
.content {
  max-width: 1200px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: 55px;
}

.section-tag {
  display: inline-block;
  background: rgba(255, 107, 53, 0.12);
  border: 1px solid rgba(255, 107, 53, 0.35);
  color: var(--primary-orange);
  padding: 5px 18px;
  border-radius: 50px;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 16px;
}

.section-header h2 {
  font-size: 2.5rem;
  color: var(--primary-orange);
  margin-bottom: 14px;
}

.section-header p {
  font-size: 1.1rem;
  opacity: 0.8;
  max-width: 620px;
  margin: 0 auto;
  line-height: 1.7;
}

/* ── Project Sections ──────────────────────────────── */
.projects-section {
  padding: 90px 20px;
  background: var(--dark-bg);
}

.projects-section.alt-bg {
  background: var(--darker-bg);
}

/* ═══════════════════════════════════════════════════ */
/* CASE STUDY CARDS: Shipped Project Premium Cards   */
/* ═══════════════════════════════════════════════════ */
.case-study-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(440px, 1fr));
  gap: 36px;
}

.case-study-grid--single {
  grid-template-columns: minmax(440px, 640px);
  justify-content: center;
}

.case-study-card {
  background: var(--card-bg);
  border: 1px solid rgba(255, 107, 53, 0.15);
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.35s ease;
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
  cursor: pointer;
}

.case-study-card:hover {
  border-color: rgba(255, 107, 53, 0.5);
  transform: translateY(-8px);
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.35);
}

/* Hero Image */
.case-study-hero {
  width: 100%;
  height: 260px;
  overflow: hidden;
  position: relative;
  background: linear-gradient(135deg, rgba(255, 107, 53, 0.08) 0%, rgba(255, 107, 53, 0.02) 100%);
}

.case-study-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.case-study-card:hover .case-study-image {
  transform: scale(1.06);
}

.case-study-hero--contain .case-study-image {
  object-fit: contain;
  background: #0d0b2e;
}

.case-study-hero--placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(255, 107, 53, 0.1) 0%, rgba(255, 107, 53, 0.03) 100%);
}

.hero-placeholder-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.hero-placeholder-icon {
  width: 80px;
  height: 80px;
  color: var(--primary-orange);
  opacity: 0.5;
}

/* Status Badge */
/* Anchored left: the subject of several hero crops sits on the right
   (Matt Harr's face, for one), so a right-hand badge covers them. */
.status-badge {
  position: absolute;
  top: 16px;
  left: 16px;
  padding: 6px 16px;
  border-radius: 50px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  z-index: 2;
}

/* --shipped: we built it and it is done.
   --delivered: same, but the product lives on under someone else's team. */
.status-badge--shipped,
.status-badge--delivered {
  background: linear-gradient(135deg, #22c55e, #16a34a);
  color: white;
  box-shadow: 0 2px 12px rgba(34, 197, 94, 0.3);
}

.status-badge--active {
  background: linear-gradient(135deg, #f59e0b, #ea580c);
  color: white;
  box-shadow: 0 2px 12px rgba(245, 158, 11, 0.3);
}

/* --past: our part is over and the site is no longer online */
.status-badge--past {
  background: linear-gradient(135deg, #64748b, #475569);
  color: white;
  box-shadow: 0 2px 12px rgba(100, 116, 139, 0.3);
}

.status-badge--free {
  background: linear-gradient(135deg, #22c55e, #0d9488);
  color: white;
  box-shadow: 0 2px 12px rgba(34, 197, 94, 0.3);
}

/* --prototype: a concept we built to show, not a live client site */
.status-badge--prototype {
  background: linear-gradient(135deg, #8b5cf6, #6d28d9);
  color: white;
  box-shadow: 0 2px 12px rgba(139, 92, 246, 0.3);
}

/* Website screenshots put their text top-left, so the badge moves to the
   empty top-right (clear of Arlene's book covers). See the 768px rule below. */
.case-study-hero--screenshot .status-badge {
  left: auto;
  right: 16px;
}

/* ═══════════════════════════════════════════════════ */
/* CLIENT VOICES: Testimonial Cards                  */
/* ═══════════════════════════════════════════════════ */
.voices-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(420px, 1fr));
  gap: 30px;
}

.voice-card {
  background: var(--card-bg);
  border: 1px solid rgba(255, 107, 53, 0.15);
  border-radius: 20px;
  padding: 36px 34px;
  margin: 0;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
}

.voice-card:hover {
  border-color: rgba(255, 107, 53, 0.35);
  transform: translateY(-4px);
}

.voices-more {
  text-align: center;
  margin: 36px 0 0;
}

.voices-more a {
  color: var(--primary-orange);
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.3s ease;
}

.voices-more a:hover {
  color: #FFD93D;
}

.voice-quote-mark {
  font-size: 3.4rem;
  font-weight: 700;
  line-height: 1;
  background: linear-gradient(135deg, var(--primary-orange), #FFD93D);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 8px;
}

.voice-text {
  font-size: 1rem;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.85);
  font-style: italic;
  margin: 0 0 26px;
  flex: 1;
}

.voice-author {
  display: flex;
  align-items: center;
  gap: 15px;
}

.voice-author img {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid rgba(255, 107, 53, 0.35);
  flex-shrink: 0;
}

.voice-author strong {
  display: block;
  color: white;
  font-size: 1rem;
  font-weight: 700;
}

.voice-author span {
  display: block;
  color: var(--primary-orange);
  font-size: 0.88rem;
  margin-top: 2px;
}

.voice-author .voice-source {
  color: rgba(255, 255, 255, 0.4);
  font-size: 0.8rem;
}

/* Logo Overlay */
.case-study-logo {
  position: absolute;
  bottom: 14px;
  right: 14px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid rgba(255, 107, 53, 0.5);
  background: var(--darker-bg);
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.4);
  z-index: 2;
}

/* Card Body */
.case-study-body {
  padding: 30px 28px 28px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.case-study-body h3 {
  font-size: 1.4rem;
  font-weight: 700;
  color: white;
  margin-bottom: 12px;
}

.case-study-result {
  font-size: 0.98rem;
  line-height: 1.75;
  opacity: 0.85;
  margin-bottom: 20px;
  flex: 1;
}

.case-study-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}

.stack-tag {
  background: rgba(255, 107, 53, 0.1);
  border: 1px solid rgba(255, 107, 53, 0.25);
  color: var(--primary-orange);
  padding: 5px 14px;
  border-radius: 50px;
  font-size: 0.78rem;
  font-weight: 600;
}

.case-study-link {
  display: inline-block;
  color: var(--primary-orange);
  font-size: 0.95rem;
  font-weight: 600;
  transition: all 0.3s ease;
  margin-top: auto;
}

.case-study-card:hover .case-study-link {
  color: #FFD93D;
  transform: translateX(4px);
}

/* ── CTA Section ───────────────────────────────────── */
/* Darker, so it alternates with the plain Concept Prototype section above */
.cta-section {
  padding: 90px 20px;
  background: var(--darker-bg);
  text-align: center;
}

.cta-section .content {
  max-width: 760px;
}

.cta-section h2 {
  font-size: 2.5rem;
  font-weight: 700;
  color: white;
  margin-bottom: 16px;
}

.cta-section p {
  opacity: 0.85;
  font-size: 1.1rem;
  margin-bottom: 38px;
  line-height: 1.7;
}

.cta-buttons {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-primary {
  background: linear-gradient(135deg, var(--primary-orange), var(--deep-orange));
  color: white;
  padding: 15px 35px;
  border-radius: 50px;
  font-weight: bold;
  text-decoration: none;
  transition: all 0.3s ease;
  font-size: 1rem;
  display: inline-block;
}

.btn-primary:hover {
  background: linear-gradient(135deg, var(--deep-orange), var(--primary-orange));
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(255, 107, 53, 0.35);
}

.btn-secondary {
  background: transparent;
  color: var(--primary-orange);
  padding: 15px 35px;
  border-radius: 50px;
  font-weight: bold;
  text-decoration: none;
  border: 2px solid var(--primary-orange);
  transition: all 0.3s ease;
  font-size: 1rem;
  display: inline-block;
}

.btn-secondary:hover {
  background: var(--primary-orange);
  color: white;
  transform: translateY(-2px);
}

/* ── Responsive ────────────────────────────────────── */
@media (max-width: 768px) {
  .hero h1 {
    font-size: 2.4rem;
  }

  .hero p {
    font-size: 1.1rem;
  }

  .section-header h2 {
    font-size: 2rem;
  }

  .case-study-grid,
  .case-study-grid--single,
  .voices-grid {
    grid-template-columns: 1fr;
  }

  .voice-card {
    padding: 28px 24px;
  }

  .voice-author {
    flex-direction: column;
    text-align: center;
  }

  .case-study-hero {
    height: 200px;
  }

  /* A fixed 200px strip crops a screenshot unpredictably, so show all of it.
     11% down is where the Arlene screenshot's nav ends, so the badge sits between
     the nav and the book covers at every one-column width. The NeO Frequency's
     image has no nav, so there the badge sits on the dark sky. */
  .case-study-hero.case-study-hero--screenshot {
    height: auto;
    aspect-ratio: 16 / 9;
  }

  .case-study-hero--screenshot .status-badge {
    top: 11%;
  }
}

@media (max-width: 480px) {
  .hero {
    padding: 120px 16px 50px;
  }

  .hero h1 {
    font-size: 2rem;
  }

  .hero p {
    font-size: 1rem;
    line-height: 1.6;
  }

  .launch-badge {
    font-size: 0.85rem;
    padding: 10px 18px;
    white-space: normal;
  }

  .section-header h2 {
    font-size: 1.7rem;
  }

  .projects-section {
    padding: 60px 16px;
  }

  .voice-card {
    padding: 22px 16px;
  }

  .case-study-card {
    border-radius: 14px;
  }
}
</style>