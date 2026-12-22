<template>
  <footer>    <div class="footer-content">
      <p class="footer-one-liner">
        A business with a mission. We're a technical partner for early ideas on small budgets, planning
        and building websites, mobile apps and AI tools with you: a free working prototype first, no development
        fee and no lock-in. That work keeps practical education free for everyone who keeps learning.
      </p>
      <p class="footer-email">
        Email the Guild Master: <a href="mailto:quan.nguyen@skill-wanderer.com">quan.nguyen@skill-wanderer.com</a>
      </p>
      <div class="footer-links">
        <NuxtLink to="/">Home</NuxtLink>
        <NuxtLink to="/learning-path">Learning Paths</NuxtLink>
        <NuxtLink to="/learners">Learner Stories</NuxtLink>
        <a href="https://dojo.skill-wanderer.com" target="_blank" rel="noopener noreferrer">Dojo</a>
        <a href="https://wanderings.skill-wanderer.com" target="_blank" rel="noopener noreferrer">Wanderings Blog</a>
        <NuxtLink to="/work-with-us">Work With Us</NuxtLink>
        <NuxtLink to="/work-with-us/service-model">How It Works</NuxtLink>
        <NuxtLink to="/work-with-us/our-projects">Client Projects</NuxtLink>
        <NuxtLink to="/work-with-us/testimonials">Testimonials</NuxtLink>
        <NuxtLink to="/about">About</NuxtLink>
        <NuxtLink to="/business-with-a-mission">Business With a Mission</NuxtLink>
        <NuxtLink to="/principles">12 Principles</NuxtLink>
        <NuxtLink to="/roadmap">Roadmap</NuxtLink>
        <NuxtLink to="/help-the-mission">Help the Mission</NuxtLink>
        <a href="https://linkedin.com/company/skill-wanderer" target="_blank" rel="noopener noreferrer">Company LinkedIn</a>
        <NuxtLink to="/contact">Contact</NuxtLink>
        <NuxtLink to="/privacy-policy">Privacy Policy</NuxtLink>
        <NuxtLink to="/terms-of-service">Terms of Service</NuxtLink>
        <NuxtLink to="/cookie-policy">Cookie Policy</NuxtLink>
        <!-- Easter egg: Hidden link to the mission section of the About page -->
        <NuxtLink to="/about#mission" class="easter-egg-footer" title="The Heart of Skill-Wanderer (Motivation for Founder)">❤️</NuxtLink>
      </div>
      
      <div class="open-source-info">
        <p>
          This website is open source! 
          <a href="https://github.com/skill-wanderer/skill-wanderer-landing-page" target="_blank" rel="noopener noreferrer" aria-label="View source code on GitHub">
            <span aria-hidden="true">⚡</span> View the source code
          </a> 
          and contribute to the guild's mission.
        </p>
      </div>
      
      <p>Licensed under the <a href="https://github.com/skill-wanderer/skill-wanderer-landing-page/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">Apache License 2.0</a>. Skill-Wanderer is open source.</p>
    </div>
  </footer>
</template>

<style scoped>
:root {
  --primary-orange: #FF6B35;
  --deeper-bg: #0f0f0f;
  --light-text: #e0e0e0;
}

footer {
  padding: 60px 20px 30px;
  background: var(--deeper-bg);
  border-top: 1px solid rgba(255, 107, 53, 0.2);
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}

.footer-one-liner {
  max-width: 720px;
  margin: 0 auto 12px;
  color: var(--light-text);
  font-size: 0.95rem;
  line-height: 1.7;
  opacity: 0.85;
}

.footer-email {
  margin: 0 0 30px;
  color: var(--light-text);
  font-size: 0.95rem;
  opacity: 0.85;
}

.footer-email a {
  color: var(--primary-orange);
  font-weight: 600;
  text-decoration: none;
}

.footer-email a:hover {
  text-decoration: underline;
}

.footer-links {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px 28px;
  margin-bottom: 30px;
}

.footer-links a {
  color: var(--light-text);
  text-decoration: none;
  transition: color 0.3s ease;
  white-space: nowrap;
}

.footer-links a:hover {
  color: var(--primary-orange);
}

.open-source-info {
  margin-bottom: 20px;
  padding: 20px;
  background: rgba(255, 107, 53, 0.1);
  border-radius: 8px;
  border: 1px solid rgba(255, 107, 53, 0.2);
}

.open-source-info p {
  margin: 0;
  color: var(--light-text);
  font-size: 14px;
  line-height: 1.5;
}

.open-source-info a {
  color: var(--primary-orange);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.open-source-info a:hover {
  color: #ff8a65;
  text-decoration: underline;
}

/* Easter egg styling for footer */
.easter-egg-footer {
  color: var(--primary-orange);
  text-decoration: none;
  font-size: 1.1rem;
  opacity: 0.7;
  transition: all 0.3s ease;
  animation: heartBeat 1.2s ease-in-out infinite;
  display: inline-block;
}

.easter-egg-footer:hover {
  opacity: 1;
  transform: scale(1.2);
  color: #ff8a65;
}

@keyframes heartBeat {
  0% { transform: scale(1); }
  15% { transform: scale(1.3); }
  30% { transform: scale(1); }
  45% { transform: scale(1.3); }
  60% { transform: scale(1); }
  100% { transform: scale(1); }
}

/* Responsive */
@media (max-width: 768px) {
  .footer-links {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 14px 20px;
    justify-items: center;
  }
}

@media (max-width: 400px) {
  .footer-links {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px 16px;
  }
}
</style>
