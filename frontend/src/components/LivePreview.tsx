import React from 'react';
import { Github, Linkedin, Twitter, Globe, Mail, ExternalLink } from 'lucide-react';
import type { ProfileData } from '../hooks/useProfileData';

interface LivePreviewProps {
  profile: ProfileData;
}

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  website: Globe,
  email: Mail,
};

const SOCIAL_LABELS = {
  github: 'GitHub',
  linkedin: 'LinkedIn',
  twitter: 'Twitter',
  website: 'Website',
  email: 'Email',
};

export function LivePreview({ profile }: LivePreviewProps) {
  const { name, tagline, bio, photoURL, socialLinks, skills, projects } = profile;

  const activeSocialLinks = Object.entries(socialLinks).filter(([, val]) => val.trim() !== '');

  return (
    <div className="bg-ink-900 text-cream min-h-full font-body overflow-hidden">
      {/* Hero Banner */}
      <div className="w-full overflow-hidden" style={{ height: '160px' }}>
        <img
          src="/assets/generated/site-hero-banner.dim_1200x400.png"
          alt="Hero Banner"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Profile Section */}
      <div className="px-6 pt-8 pb-6">
        <div className="flex items-start gap-5">
          {/* Avatar */}
          <div className="flex-shrink-0">
            {photoURL ? (
              <img
                src={photoURL}
                alt={name || 'Profile'}
                className="w-16 h-16 rounded-full object-cover border-2 border-primary"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-display font-800 text-2xl">
                {name ? name.charAt(0).toUpperCase() : '?'}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h1 className="font-display font-800 text-2xl leading-tight text-cream break-words">
              {name || <span className="text-cream-dim/40 italic font-normal text-lg">Your Name</span>}
            </h1>
            {tagline && (
              <p className="text-primary text-sm font-semibold mt-1">{tagline}</p>
            )}
            {bio && (
              <p className="text-cream-muted text-xs leading-relaxed mt-2 line-clamp-3">{bio}</p>
            )}
          </div>
        </div>

        {/* Social Links */}
        {activeSocialLinks.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {activeSocialLinks.map(([key, value]) => {
              const Icon = SOCIAL_ICONS[key as keyof typeof SOCIAL_ICONS];
              const label = SOCIAL_LABELS[key as keyof typeof SOCIAL_LABELS];
              const href = key === 'email' ? `mailto:${value}` : value;
              return (
                <a
                  key={key}
                  href={href}
                  target={key !== 'email' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-primary/50 text-primary text-xs font-semibold tracking-wider uppercase hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Icon size={11} />
                  {label}
                </a>
              );
            })}
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="h-px bg-ink-600 mx-6" />

      {/* Skills Section */}
      <div className="px-6 py-6">
        <p className="text-xs font-bold tracking-widest uppercase text-primary mb-1">Expertise</p>
        <h2 className="font-display font-700 text-lg text-cream mb-4">Skills</h2>

        {skills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 bg-ink-700 border border-ink-600 text-cream text-xs font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-cream-dim/40 text-xs italic">No skills added yet.</p>
        )}
      </div>

      {/* Divider */}
      <div className="h-px bg-ink-600 mx-6" />

      {/* Projects Section */}
      <div className="px-6 py-6">
        <p className="text-xs font-bold tracking-widest uppercase text-primary mb-1">Work</p>
        <h2 className="font-display font-700 text-lg text-cream mb-4">Projects</h2>

        {projects.length > 0 ? (
          <div className="space-y-3">
            {projects.map((project) => (
              <div key={project.id} className="bg-ink-800 border border-ink-600 p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display font-700 text-sm text-cream">
                    {project.title || <span className="text-cream-dim/40 italic font-normal">Untitled Project</span>}
                  </h3>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary flex-shrink-0"
                    >
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
                {project.description && (
                  <p className="text-cream-muted text-xs leading-relaxed mt-1.5 line-clamp-2">
                    {project.description}
                  </p>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary text-xs font-semibold mt-2 inline-block hover:text-amber-light transition-colors"
                  >
                    View Project →
                  </a>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-cream-dim/40 text-xs italic">No projects added yet.</p>
        )}
      </div>

      {/* Preview Footer */}
      <div className="px-6 py-4 border-t border-ink-600 text-center">
        <p className="text-cream-dim/30 text-xs">
          © {new Date().getFullYear()} {name || 'Portfolio'}
        </p>
      </div>
    </div>
  );
}
