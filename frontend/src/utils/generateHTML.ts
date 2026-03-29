import type { ProfileData } from '../hooks/useProfileData';

export function generateHTML(profile: ProfileData): string {
  const { name, tagline, bio, photoURL, socialLinks, skills, projects } = profile;

  const skillsHTML = skills.length > 0
    ? skills.map(s => `<span class="skill-tag">${escapeHtml(s)}</span>`).join('')
    : '<span style="color:#888;">No skills added yet.</span>';

  const projectsHTML = projects.length > 0
    ? projects.map(p => `
      <div class="project-card">
        <h3 class="project-title">${escapeHtml(p.title || 'Untitled Project')}</h3>
        <p class="project-desc">${escapeHtml(p.description || '')}</p>
        ${p.link ? `<a href="${escapeHtml(p.link)}" target="_blank" rel="noopener noreferrer" class="project-link">View Project →</a>` : ''}
      </div>
    `).join('')
    : '<p style="color:#888;">No projects added yet.</p>';

  const socialLinksHTML = [
    socialLinks.github && `<a href="${escapeHtml(socialLinks.github)}" target="_blank" rel="noopener noreferrer" class="social-link">GitHub</a>`,
    socialLinks.linkedin && `<a href="${escapeHtml(socialLinks.linkedin)}" target="_blank" rel="noopener noreferrer" class="social-link">LinkedIn</a>`,
    socialLinks.twitter && `<a href="${escapeHtml(socialLinks.twitter)}" target="_blank" rel="noopener noreferrer" class="social-link">Twitter</a>`,
    socialLinks.website && `<a href="${escapeHtml(socialLinks.website)}" target="_blank" rel="noopener noreferrer" class="social-link">Website</a>`,
    socialLinks.email && `<a href="mailto:${escapeHtml(socialLinks.email)}" class="social-link">Email</a>`,
  ].filter(Boolean).join('');

  const photoHTML = photoURL
    ? `<img src="${escapeHtml(photoURL)}" alt="${escapeHtml(name)}" class="profile-photo" />`
    : `<div class="profile-photo-placeholder">${name ? escapeHtml(name.charAt(0).toUpperCase()) : '?'}</div>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(name || 'My Portfolio')}</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Inter:wght@300;400;500&display=swap');

    :root {
      --bg: #0f0f0f;
      --bg-card: #1a1a1a;
      --text: #f0ede8;
      --text-muted: #888;
      --accent: #d4a017;
      --accent-light: #f0c040;
      --border: #2a2a2a;
    }

    body {
      background: var(--bg);
      color: var(--text);
      font-family: 'Inter', sans-serif;
      line-height: 1.6;
      min-height: 100vh;
    }

    .hero-banner {
      width: 100%;
      height: 280px;
      object-fit: cover;
      display: block;
    }

    .container {
      max-width: 860px;
      margin: 0 auto;
      padding: 0 24px;
    }

    /* Profile Section */
    .profile-section {
      padding: 56px 0 40px;
      display: flex;
      align-items: flex-start;
      gap: 32px;
    }

    .profile-photo {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      object-fit: cover;
      border: 3px solid var(--accent);
      flex-shrink: 0;
    }

    .profile-photo-placeholder {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      background: var(--accent);
      color: var(--bg);
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Syne', sans-serif;
      font-size: 2.5rem;
      font-weight: 800;
      flex-shrink: 0;
    }

    .profile-info { flex: 1; }

    .profile-name {
      font-family: 'Syne', sans-serif;
      font-size: 2.8rem;
      font-weight: 800;
      line-height: 1.1;
      color: var(--text);
      margin-bottom: 8px;
    }

    .profile-tagline {
      font-size: 1.1rem;
      color: var(--accent);
      font-weight: 500;
      margin-bottom: 16px;
    }

    .profile-bio {
      font-size: 0.95rem;
      color: #bbb;
      max-width: 560px;
      line-height: 1.7;
      margin-bottom: 20px;
    }

    .social-links { display: flex; flex-wrap: wrap; gap: 10px; }

    .social-link {
      display: inline-block;
      padding: 6px 16px;
      border: 1px solid var(--accent);
      color: var(--accent);
      text-decoration: none;
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      transition: all 0.2s;
    }

    .social-link:hover {
      background: var(--accent);
      color: var(--bg);
    }

    /* Divider */
    .divider {
      height: 1px;
      background: var(--border);
      margin: 0;
    }

    /* Sections */
    .section {
      padding: 48px 0;
    }

    .section-label {
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 24px;
    }

    .section-title {
      font-family: 'Syne', sans-serif;
      font-size: 1.8rem;
      font-weight: 700;
      margin-bottom: 28px;
      color: var(--text);
    }

    /* Skills */
    .skills-grid { display: flex; flex-wrap: wrap; gap: 10px; }

    .skill-tag {
      display: inline-block;
      padding: 6px 16px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      color: var(--text);
      font-size: 0.85rem;
      font-weight: 500;
    }

    /* Projects */
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 20px;
    }

    .project-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      padding: 24px;
    }

    .project-title {
      font-family: 'Syne', sans-serif;
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--text);
      margin-bottom: 10px;
    }

    .project-desc {
      font-size: 0.875rem;
      color: #999;
      line-height: 1.6;
      margin-bottom: 16px;
    }

    .project-link {
      color: var(--accent);
      text-decoration: none;
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 0.05em;
    }

    .project-link:hover { color: var(--accent-light); }

    /* Footer */
    footer {
      border-top: 1px solid var(--border);
      padding: 32px 0;
      text-align: center;
      color: var(--text-muted);
      font-size: 0.8rem;
    }

    footer a { color: var(--accent); text-decoration: none; }

    @media (max-width: 600px) {
      .profile-section { flex-direction: column; }
      .profile-name { font-size: 2rem; }
      .projects-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <img src="/assets/generated/site-hero-banner.dim_1200x400.png" alt="Hero Banner" class="hero-banner" />

  <div class="container">
    <section class="profile-section">
      ${photoHTML}
      <div class="profile-info">
        <h1 class="profile-name">${escapeHtml(name || 'Your Name')}</h1>
        ${tagline ? `<p class="profile-tagline">${escapeHtml(tagline)}</p>` : ''}
        ${bio ? `<p class="profile-bio">${escapeHtml(bio)}</p>` : ''}
        ${socialLinksHTML ? `<div class="social-links">${socialLinksHTML}</div>` : ''}
      </div>
    </section>

    <div class="divider"></div>

    <section class="section">
      <p class="section-label">Expertise</p>
      <h2 class="section-title">Skills</h2>
      <div class="skills-grid">${skillsHTML}</div>
    </section>

    <div class="divider"></div>

    <section class="section">
      <p class="section-label">Work</p>
      <h2 class="section-title">Projects</h2>
      <div class="projects-grid">${projectsHTML}</div>
    </section>
  </div>

  <footer>
    <div class="container">
      <p>© ${new Date().getFullYear()} ${escapeHtml(name || 'Portfolio')} · Built with <a href="https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'personal-website-builder')}" target="_blank" rel="noopener noreferrer">caffeine.ai</a></p>
    </div>
  </footer>
</body>
</html>`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
