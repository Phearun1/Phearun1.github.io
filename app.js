/**
 * VisionOS Spatial Glass — Production App
 * Zero dependencies, reads window.PORTFOLIO_DATA
 */

(function() {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) {
    console.error('PORTFOLIO_DATA not found');
    return;
  }

  // Crisp Social Brand SVG Icons
  const SOCIAL_ICONS = {
    github: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.35 9.35 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
    telegram: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M21.94 4.34a1.2 1.2 0 0 0-1.26-.17L2.9 11.44a1.1 1.1 0 0 0 .06 2.06l4.46 1.54 1.72 5.36a.9.9 0 0 0 1.49.39l2.48-2.4 4.56 3.36a1.15 1.15 0 0 0 1.8-.68l2.8-15.46a1.2 1.2 0 0 0-.33-1.27Zm-4.2 3.8-7.95 7.22-.3 3.16-1.22-3.82 9.47-6.56Z"/></svg>`
  };

  function getSocialIcon(social) {
    const key = (social.label || '').toLowerCase();
    if (key.includes('linkedin')) return SOCIAL_ICONS.linkedin;
    if (key.includes('github')) return SOCIAL_ICONS.github;
    if (key.includes('telegram')) return SOCIAL_ICONS.telegram;
    return escapeHtml(social.short || '');
  }

  // Tailored SVG Visuals (fallback when an item has no raster photo)
  const SVG_SCHEMATICS = {
    'khmer-toxic': `<svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="180" fill="#eef3fb"/>
      <rect x="20" y="22" width="280" height="136" rx="14" fill="#ffffff" stroke="rgba(18,21,30,0.08)" stroke-width="1.2"/>
      <rect x="34" y="36" width="84" height="22" rx="11" fill="rgba(255,59,48,0.12)" stroke="rgba(255,59,48,0.35)"/>
      <text x="76" y="50" text-anchor="middle" fill="#d92d20" font-family="ui-monospace,monospace" font-size="10" font-weight="700">TOXIC</text>
      <rect x="128" y="36" width="106" height="22" rx="11" fill="rgba(0,113,227,0.1)"/>
      <text x="181" y="50" text-anchor="middle" fill="#0071e3" font-family="ui-monospace,monospace" font-size="9.5" font-weight="600">JSON · EVIDENCE</text>
      <rect x="34" y="72" width="252" height="32" rx="8" fill="#f5f7fc"/>
      <text x="46" y="92" fill="#12151e" font-family="-apple-system,sans-serif" font-size="11.5" font-weight="600">label · translation · evidence · reason</text>
      <rect x="34" y="116" width="164" height="10" rx="5" fill="rgba(0,113,227,0.22)"/>
      <rect x="34" y="134" width="218" height="8" rx="4" fill="rgba(18,21,30,0.1)"/>
    </svg>`,

    'khmer-classifier': `<svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="180" fill="#eef3fb"/>
      <rect x="20" y="22" width="280" height="136" rx="14" fill="#ffffff" stroke="rgba(18,21,30,0.08)" stroke-width="1.2"/>
      <text x="36" y="45" fill="#6e778c" font-family="ui-monospace,monospace" font-size="9.5" font-weight="600" letter-spacing="0.8">4-CLASS KHMER BENCHMARK</text>
      <text x="36" y="71" fill="#12151e" font-family="-apple-system,sans-serif" font-size="10.5" font-weight="600">Education</text>
      <rect x="116" y="61" width="162" height="12" rx="6" fill="#f1f4fa"/>
      <rect x="116" y="61" width="142" height="12" rx="6" fill="#0071e3"/>
      <text x="36" y="95" fill="#12151e" font-family="-apple-system,sans-serif" font-size="10.5" font-weight="600">Healthcare</text>
      <rect x="116" y="85" width="162" height="12" rx="6" fill="#f1f4fa"/>
      <rect x="116" y="85" width="124" height="12" rx="6" fill="#5e5ce6"/>
      <text x="36" y="119" fill="#12151e" font-family="-apple-system,sans-serif" font-size="10.5" font-weight="600">Science</text>
      <rect x="116" y="109" width="162" height="12" rx="6" fill="#f1f4fa"/>
      <rect x="116" y="109" width="112" height="12" rx="6" fill="#0a84ff" fill-opacity="0.78"/>
      <text x="36" y="143" fill="#12151e" font-family="-apple-system,sans-serif" font-size="10.5" font-weight="600">Sport</text>
      <rect x="116" y="133" width="162" height="12" rx="6" fill="#f1f4fa"/>
      <rect x="116" y="133" width="136" height="12" rx="6" fill="#30b0c7"/>
    </svg>`,

    'tensor-grid': `<svg viewBox="0 0 200 150" fill="none">
      <g stroke="rgba(18,21,30,0.08)">
        <path d="M20 40H180M20 75H180M20 110H180"/>
        <path d="M60 20V130M100 20V130M140 20V130"/>
      </g>
      <rect x="60" y="40" width="40" height="35" rx="6" fill="#0071e3" fill-opacity="0.18" stroke="#0071e3" stroke-width="1.5"/>
      <rect x="100" y="75" width="80" height="35" rx="6" fill="#5e5ce6" fill-opacity="0.24" stroke="#5e5ce6" stroke-width="1.6"/>
    </svg>`,

    'wave-compute': `<svg viewBox="0 0 200 150" fill="none">
      <path d="M14 104 C 48 104, 62 38, 102 38 C 142 38, 152 114, 188 60" stroke="#0071e3" stroke-width="2.4" fill="none"/>
      <circle cx="102" cy="38" r="4.5" fill="#0071e3"/>
    </svg>`
  };

  function renderVisual(item) {
    if (item.image && item.image.trim() !== '') {
      return `<img src="${item.image}" alt="${escapeHtml(item.imageAlt || item.title)}" class="media-cover">`;
    }
    return SVG_SCHEMATICS[item.visual] || SVG_SCHEMATICS['tensor-grid'];
  }

  function renderBullets(bullets) {
    if (!bullets || !bullets.length) return '';
    return `<ul class="bullet-list">${bullets.map(b => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`;
  }

  function createAvatarOrb(initials, size = 72) {
    const avatarImage = DATA.profile.avatarImage;
    if (avatarImage && avatarImage.trim() !== '') {
      return `<img src="${avatarImage}" alt="${escapeHtml(DATA.profile.name)}" class="avatar-photo">`;
    }
    return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" fill="none">
      <circle cx="40" cy="31" r="14" fill="#fff" fill-opacity="0.16" stroke="#fff" stroke-opacity="0.45" stroke-width="1.3"/>
      <path d="M18 72c3-14 12-21 22-21s19 7 22 21" fill="#fff" fill-opacity="0.16" stroke="#fff" stroke-opacity="0.45" stroke-width="1.3"/>
      <text x="40" y="36" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">${initials}</text>
    </svg>`;
  }

  function escapeHtml(text) {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    return String(text).replace(/[&<>"']/g, m => map[m]);
  }

  const allProjects = [...DATA.papers, ...DATA.projects];
  const homeProjects = ['nlp-llm', 'robotic', 'fun-project'].map(key =>
    allProjects.find(project => project.homeFeatured && project.homeCategoryKey === key)
  );

  function renderFeaturedHeader() {
    return `
      <div class="track-head featured-head">
        <h2>Featured Projects</h2>
        <button type="button" class="pill-btn secondary all-projects-btn" data-go-tab="projects">All Projects →</button>
      </div>
    `;
  }

  function renderProjectLinks(project) {
    const links = project.links.map(link =>
      `<a href="${link.url}" class="chip" target="_blank" rel="noopener">${link.label}</a>`
    );
    if (project.bibtex) {
      links.push(`<a href="#" class="chip accent" data-paper-id="${project.id}">BibTeX</a>`);
    }
    return links.join('');
  }

  function renderProjectTile(project, { home = false, excludeFromAll = false } = {}) {
    const ongoing = project.status === 'in-development';
    return `
      <article class="work-tile glass-soft${ongoing ? ' proj-in-development' : ''}"
        ${home ? `data-category="${project.homeCategoryKey}"` : ''}
        ${excludeFromAll ? 'data-exclude-from-all hidden' : ''}>
        ${home ? `
          <div class="proj-meta-row">
            <span class="venue-tag category-pill">${project.homeCategory}</span>
            ${ongoing ? '<span class="status-pill">In development</span>' :
              '<span class="status-pill status-pill-completed"><span aria-hidden="true">✓</span> Completed</span>'}
          </div>
        ` : ''}
        <div class="tile-vis">
          ${!home && project.stars ? `<span class="venue-tag">${project.stars}</span>` : ''}
          ${renderVisual(project)}
        </div>
        ${!home ? `
          <div class="proj-meta-row">
            <span class="eyebrow">${project.eyebrow || project.venue}</span>
            ${ongoing ? '<span class="status-pill">In development</span>' : ''}
          </div>
        ` : ''}
        <h3 class="tile-title">${project.title}</h3>
        ${renderBullets(project.bullets)}
        <div class="tile-actions">${renderProjectLinks(project)}</div>
      </article>
    `;
  }

  function renderProjects(desktop = false) {
    const completed = allProjects.filter(project => project.status === 'completed');
    const ongoing = allProjects.filter(project => project.status === 'in-development');

    return `
      <div class="${desktop ? 'dual-track' : 'mobile-project-groups'}">
        <section>
          <div class="track-head">
            <h2>Completed Projects</h2>
            <span class="section-cue" aria-hidden="true">✓</span>
          </div>
          <div class="paper-list">
            ${completed.map(project => desktop ? `
              <article class="paper-row paper-with-media glass-soft">
                <div class="paper-thumb">${renderVisual(project)}</div>
                <div class="paper-body">
                  <div class="paper-top"><span class="venue-tag">${project.venue}</span></div>
                  <h3 class="paper-title">${project.title}</h3>
                  ${renderBullets(project.bullets)}
                  <div class="paper-links">${renderProjectLinks(project)}</div>
                </div>
              </article>
            ` : renderProjectTile(project)).join('')}
          </div>
        </section>
        <section>
          <div class="track-head">
            <h2>Ongoing Projects</h2>
            <span class="section-cue section-cue-dot" aria-hidden="true"></span>
          </div>
          <div class="proj-list">
            ${ongoing.map(project => renderProjectTile(project)).join('')}
          </div>
        </section>
      </div>
    `;
  }

  // Desktop Layout 02: Floating Rail & Dual-Track Workspace
  function renderDesktop() {
    const frame = document.querySelector('.spatial-frame');
    if (!frame) return;

    const rail = frame.querySelector('.vision-rail');
    if (rail) {
      rail.innerHTML = `
        <a href="#" class="rail-item active" data-tab="all" aria-current="page">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
          <span>All</span>
        </a>
        <a href="#" class="rail-item" data-tab="publications">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
          <span>Publications</span>
        </a>
        <a href="#" class="rail-item" data-tab="projects">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          <span>Projects</span>
        </a>
        <a href="#" class="rail-item" data-tab="cv">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>
          <span>Bio</span>
        </a>
        <div class="rail-divider"></div>
        <a href="#" class="rail-item" data-tab="mail">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>
          <span>Mail</span>
        </a>
      `;
    }

    const win = frame.querySelector('.vision-window');
    if (!win) return;

    const profile = DATA.profile;

    win.innerHTML = `
      <header class="profile-ribbon glass-soft">
        <div class="ribbon-left">
          <div class="avatar-orb ribbon-avatar">
            ${createAvatarOrb(profile.initials, 76)}
          </div>
          <div>
            <span class="status-badge"><span class="status-dot"></span>${profile.status}</span>
            <h1 class="ribbon-name" style="margin-top:6px;">${profile.name}</h1>
            <div class="ribbon-role">${profile.role}</div>
            ${profile.uniLogo ? `
              <div class="uni-lockup-pill">
                <img src="${profile.uniLogo}" alt="${escapeHtml(profile.affiliation)}" class="uni-lockup-img">
              </div>
            ` : ''}
          </div>
        </div>
        <div class="ribbon-right">
          <a href="${profile.socials[1].url}" class="social-icon-btn" target="_blank" rel="noopener" title="LinkedIn" aria-label="LinkedIn">${SOCIAL_ICONS.linkedin}</a>
          <a href="${profile.socials[0].url}" class="social-icon-btn" target="_blank" rel="noopener" title="GitHub" aria-label="GitHub">${SOCIAL_ICONS.github}</a>
          <a href="${profile.socials[2].url}" class="social-icon-btn" target="_blank" rel="noopener" title="Telegram" aria-label="Telegram">${SOCIAL_ICONS.telegram}</a>
          <a href="mailto:${profile.email}" class="pill-btn primary">Email Me</a>
        </div>
      </header>

      <div class="desktop-tab-content" data-tab="all">
        <section>
          ${renderFeaturedHeader()}
          <div class="home-category-grid">
            ${homeProjects.map(project => renderProjectTile(project, { home: true })).join('')}
          </div>
        </section>
      </div>

      <div class="desktop-tab-content" data-tab="publications" style="display:none;">
        <section>
          <div class="track-head">
            <h2>Publications</h2>
            <a href="https://medium.com/@phearun6600" class="chip" target="_blank" rel="noopener">Medium Profile ↗</a>
          </div>
          <div class="pub-list">
            ${(DATA.publications || []).map(pub => `
              <article class="pub-card glass-soft">
                <a href="${pub.url}" class="pub-thumb" target="_blank" rel="noopener">
                  <span class="venue-tag pub-platform-badge">${pub.platform}</span>
                  ${renderVisual(pub)}
                </a>
                <div class="pub-body">
                  <div class="pub-meta-row">
                    <span class="pub-kind-pill">${pub.kind}</span>
                    <span class="pub-date">${pub.date}</span>
                  </div>
                  <h3 class="pub-title">
                    <a href="${pub.url}" target="_blank" rel="noopener">${pub.title}</a>
                  </h3>
                  ${renderBullets(pub.bullets)}
                  <div class="pub-foot">
                    <a href="${pub.url}" class="pill-btn primary pub-cta" target="_blank" rel="noopener">${pub.ctaLabel || 'Read Publication'} ↗</a>
                    <div class="pub-tags">
                      ${(pub.tags || []).map(tag => `<span class="pub-tag">${tag}</span>`).join('')}
                    </div>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        </section>
      </div>

      <div class="desktop-tab-content" data-tab="projects" style="display:none;">
        ${renderProjects(true)}
      </div>

      <div class="desktop-tab-content" data-tab="cv" style="display:none;">
        <section>
          <div class="track-head">
            <h2>Background &amp; Skills</h2>
          </div>
          ${profile.focusAreas && profile.focusAreas.length ? `
            <div class="focus-card bio-focus-card glass-soft">
              <h3 class="cv-section-title">Focus Areas</h3>
              <div class="focus-grid">
                ${profile.focusAreas.map(area => `
                  <div class="focus-grid-item">
                    <div class="focus-title">${area.title}</div>
                    <div class="focus-detail">${area.detail}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
          <div class="cv-grid">
            <div class="cv-card glass-soft">
              <h3 class="cv-section-title">Education</h3>
              ${DATA.cv.education.map(edu => `
                <div class="cv-item">
                  <div class="cv-period">${edu.period}</div>
                  <div class="cv-title">${edu.title}</div>
                  <div class="cv-org">${edu.org}</div>
                  <div class="cv-detail">${edu.detail}</div>
                </div>
              `).join('')}
            </div>
            <div class="cv-card glass-soft">
              <h3 class="cv-section-title">Experience</h3>
              ${DATA.cv.experience.map(exp => `
                <div class="cv-item">
                  <div class="cv-period">${exp.period}</div>
                  <div class="cv-title">${exp.title}</div>
                  <div class="cv-org">${exp.org}</div>
                  <div class="cv-detail">${exp.detail}</div>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="cv-skills">
            <h3 class="cv-section-title">Skills</h3>
            <div class="skill-chips">
              ${DATA.cv.skills.map(skill => `<span class="skill-chip">${skill}</span>`).join('')}
            </div>
          </div>
        </section>
      </div>

      <div class="desktop-tab-content" data-tab="mail" style="display:none;">
        <section>
          <div class="track-head">
            <h2>Contact</h2>
          </div>
          <div class="contact-card glass-soft">
            <div class="contact-info">
              <div class="contact-row">
                <strong>Email:</strong>
                <a href="mailto:${profile.email}" class="contact-email">${profile.email}</a>
              </div>
              <div class="contact-row">
                <strong>Location:</strong>
                <span>${profile.location}</span>
              </div>
              <div class="contact-row">
                <strong>Affiliation:</strong>
                <span>${profile.affiliation}</span>
              </div>
            </div>
            <form class="contact-form" id="contact-form">
              <div class="field">
                <label for="contact-name">Name</label>
                <input type="text" id="contact-name" name="name" required>
              </div>
              <div class="field">
                <label for="contact-email">Email</label>
                <input type="email" id="contact-email" name="email" required>
              </div>
              <div class="field">
                <label for="contact-message">Message</label>
                <textarea id="contact-message" name="message" rows="4" required></textarea>
              </div>
              <button type="submit" class="pill-btn primary">Send Message</button>
            </form>
          </div>
        </section>
      </div>
    `;
  }

  // Mobile Layout 01: Spatial Bento Hero
  function renderMobile() {
    const page = document.querySelector('.mobile-page');
    if (!page) return;

    const profile = DATA.profile;
    const spotlight = homeProjects.find(project => project.spotlight);

    page.innerHTML = `
      <header class="top-bar">
        <div class="brand-pill glass">
          <span class="brand-dot">${profile.avatarImage ? `<img src="${profile.avatarImage}" alt="${escapeHtml(profile.name)}" class="avatar-photo">` : profile.initials}</span>
          <span>${profile.name}</span>
        </div>
        <nav class="ornament-nav glass">
          <a href="#" class="active" data-tab="overview" aria-current="page">Overview</a>
          <a href="#" data-tab="publications">Publications</a>
          <a href="#" data-tab="projects">Projects</a>
          <a href="#" data-tab="cv">Bio</a>
        </nav>
      </header>

      <div class="mobile-tab-content" data-tab="overview">
        <section class="hero-bento">
          <div class="hero-identity glass">
            <div>
              <div class="id-top">
                <div class="avatar-orb id-avatar">
                  ${createAvatarOrb(profile.initials, 78)}
                </div>
                <div>
                  <span class="status-badge uni-badge">
                    ${profile.uniCrest ? `<img src="${profile.uniCrest}" alt="Tsinghua" class="uni-crest-img">` : `<span class="status-dot"></span>`}
                    <span>${profile.affiliation}</span>
                  </span>
                  <div style="font-size:13px;color:var(--ink-2);margin-top:6px;font-weight:500;">${profile.role}</div>
                </div>
              </div>
              <h1 class="hero-title">${profile.headline}</h1>
              <p class="hero-sub">${profile.shortBio}</p>
            </div>
            <div class="hero-actions">
              <a href="mailto:${profile.email}" class="pill-btn primary">${profile.email}</a>
              <div class="social-cluster">
                ${[profile.socials[1], profile.socials[0], profile.socials[2]].map(s => `<a href="${s.url}" class="icon-orb" title="${s.label}" aria-label="${s.label}" target="_blank" rel="noopener">${getSocialIcon(s)}</a>`).join('')}
              </div>
            </div>
          </div>

          <article class="hero-spotlight glass">
            <div class="spotlight-visual">
              <div class="spotlight-badges">
                <span class="venue-tag category-pill">${spotlight.homeCategory}</span>
                <span class="venue-tag">${spotlight.venue}</span>
              </div>
              ${renderVisual(spotlight)}
            </div>
            <div>
              <h2 class="spotlight-title">${spotlight.title}</h2>
              ${renderBullets(spotlight.bullets)}
            </div>
            <div class="spotlight-foot">
              <div class="paper-links">${renderProjectLinks(spotlight)}</div>
              <span class="mono" style="font-size:11px;color:var(--ink-3);">${spotlight.spotlightBadge || ''}</span>
            </div>
          </article>
        </section>

        <section>
          ${renderFeaturedHeader()}
          <div class="filter-pills glass-soft" role="group" aria-label="Project categories">
            <button type="button" class="active" data-filter="all" aria-pressed="true">All</button>
            ${homeProjects.map(project => `
              <button type="button" data-filter="${project.homeCategoryKey}" aria-pressed="false">${project.homeCategory}</button>
            `).join('')}
          </div>
          <div class="bento-grid">
            ${homeProjects.map(project => renderProjectTile(project, { home: true, excludeFromAll: project === spotlight })).join('')}
          </div>
        </section>
      </div>

      <div class="mobile-tab-content" data-tab="publications" style="display:none;">
        <section>
          <div class="sec-row">
            <h2>Publications</h2>
            <a href="https://medium.com/@phearun6600" class="chip" target="_blank" rel="noopener">Medium ↗</a>
          </div>
          <div class="bento-grid">
            ${(DATA.publications || []).map(pub => `
              <article class="work-tile glass pub-mobile-card">
                <a href="${pub.url}" class="tile-vis" target="_blank" rel="noopener">
                  <span class="venue-tag">${pub.platform} · ${pub.date}</span>
                  ${renderVisual(pub)}
                </a>
                <div class="pub-meta-row">
                  <span class="pub-kind-pill">${pub.kind}</span>
                  <span class="pub-date">${(pub.tags || []).slice(0, 2).join(' · ')}</span>
                </div>
                <h3 class="tile-title">
                  <a href="${pub.url}" target="_blank" rel="noopener">${pub.title}</a>
                </h3>
                ${renderBullets(pub.bullets)}
                <div class="tile-actions">
                  <a href="${pub.url}" class="pill-btn primary pub-cta" target="_blank" rel="noopener">${pub.ctaLabel || 'Read Publication'} ↗</a>
                </div>
              </article>
            `).join('')}
          </div>
        </section>
      </div>

      <div class="mobile-tab-content" data-tab="projects" style="display:none;">
        ${renderProjects()}
      </div>

      <div class="mobile-tab-content" data-tab="cv" style="display:none;">
        <section>
          <div class="sec-row">
            <h2>Background &amp; Skills</h2>
          </div>
          ${profile.focusAreas && profile.focusAreas.length ? `
            <div class="focus-card bio-focus-card glass-soft">
              <h3 class="cv-section-title">Focus Areas</h3>
              <div class="focus-grid">
                ${profile.focusAreas.map(area => `
                  <div class="focus-grid-item">
                    <div class="focus-title">${area.title}</div>
                    <div class="focus-detail">${area.detail}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
          <div class="cv-grid">
            <div class="cv-card glass-soft">
              <h3 class="cv-section-title">Education</h3>
              ${DATA.cv.education.map(edu => `
                <div class="cv-item">
                  <div class="cv-period">${edu.period}</div>
                  <div class="cv-title">${edu.title}</div>
                  <div class="cv-org">${edu.org}</div>
                  <div class="cv-detail">${edu.detail}</div>
                </div>
              `).join('')}
            </div>
            <div class="cv-card glass-soft">
              <h3 class="cv-section-title">Experience</h3>
              ${DATA.cv.experience.map(exp => `
                <div class="cv-item">
                  <div class="cv-period">${exp.period}</div>
                  <div class="cv-title">${exp.title}</div>
                  <div class="cv-org">${exp.org}</div>
                  <div class="cv-detail">${exp.detail}</div>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="cv-skills">
            <h3 class="cv-section-title">Skills</h3>
            <div class="skill-chips">
              ${DATA.cv.skills.map(skill => `<span class="skill-chip">${skill}</span>`).join('')}
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function setupNavigation() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function bindTabs(layout, navSelector, contentSelector) {
      const navItems = layout.querySelectorAll(navSelector);
      const tabs = layout.querySelectorAll(contentSelector);

      function activateTab(tab) {
        navItems.forEach(item => {
          const active = item.dataset.tab === tab;
          item.classList.toggle('active', active);
          if (active) item.setAttribute('aria-current', 'page');
          else item.removeAttribute('aria-current');
        });
        tabs.forEach(content => {
          content.style.display = content.dataset.tab === tab ? 'block' : 'none';
        });
      }

      navItems.forEach(item => {
        item.addEventListener('click', event => {
          event.preventDefault();
          activateTab(item.dataset.tab);
        });
      });

      layout.querySelectorAll('[data-go-tab]').forEach(button => {
        button.addEventListener('click', () => {
          const tab = button.dataset.goTab;
          activateTab(tab);
          layout.querySelector(`${navSelector}[data-tab="${tab}"]`).focus({ preventScroll: true });
          window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
        });
      });
    }

    bindTabs(document.querySelector('.spatial-frame'), '.rail-item', '.desktop-tab-content');
    bindTabs(document.querySelector('.mobile-page'), '.ornament-nav a', '.mobile-tab-content');
  }

  function setupFiltering() {
    const overview = document.querySelector('.mobile-tab-content[data-tab="overview"]');
    const buttons = overview.querySelectorAll('[data-filter]');
    const tiles = overview.querySelectorAll('.work-tile');

    buttons.forEach(button => {
      button.addEventListener('click', () => {
        buttons.forEach(item => {
          const active = item === button;
          item.classList.toggle('active', active);
          item.setAttribute('aria-pressed', String(active));
        });

        const filter = button.dataset.filter;
        tiles.forEach(tile => {
          tile.hidden = filter === 'all'
            ? tile.hasAttribute('data-exclude-from-all')
            : tile.dataset.category !== filter;
        });
      });
    });
  }

  // BibTeX Modal
  function setupBibtexModal() {
    document.addEventListener('click', (e) => {
      if (e.target.matches('[data-paper-id]')) {
        e.preventDefault();
        const paper = allProjects.find(project => project.id === e.target.dataset.paperId);
        if (paper) showBibtexModal(paper.bibtex, paper.title);
      }
    });
  }

  function showBibtexModal(bibtex, title) {
    const modal = document.createElement('div');
    modal.className = 'bibtex-modal';
    modal.innerHTML = `
      <div class="modal-backdrop"></div>
      <div class="modal-content glass">
        <div class="modal-header">
          <h3>BibTeX Citation</h3>
          <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
          <div class="modal-title">${escapeHtml(title)}</div>
          <pre class="mono">${escapeHtml(bibtex)}</pre>
        </div>
        <div class="modal-footer">
          <button class="pill-btn primary" data-copy>Copy BibTeX</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const close = () => modal.remove();
    modal.querySelector('.modal-close').addEventListener('click', close);
    modal.querySelector('.modal-backdrop').addEventListener('click', close);

    const escHandler = (e) => {
      if (e.key === 'Escape') {
        close();
        document.removeEventListener('keydown', escHandler);
      }
    };
    document.addEventListener('keydown', escHandler);

    modal.querySelector('[data-copy]').addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(bibtex).then(() => {
          showToast('BibTeX copied to clipboard');
          close();
        }).catch(() => fallbackCopy(bibtex, close));
      } else {
        fallbackCopy(bibtex, close);
      }
    });
  }

  function fallbackCopy(text, onDone) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast('BibTeX copied to clipboard');
      if (onDone) onDone();
    } catch (err) {
      showToast('Failed to copy BibTeX');
    }
    document.body.removeChild(textarea);
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast glass';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 2600);
  }

  function setupContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Message ready — reach me directly at ' + DATA.profile.email);
      form.reset();
    });
  }

  function init() {
    renderDesktop();
    renderMobile();
    setupNavigation();
    setupFiltering();
    setupBibtexModal();
    setupContactForm();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
