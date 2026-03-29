import React, { useState, KeyboardEvent } from 'react';
import { X, Plus, Trash2, Github, Linkedin, Twitter, Globe, Mail } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import type { ProfileData, SocialLinks, Project } from '../hooks/useProfileData';

interface BuilderFormProps {
  profile: ProfileData;
  onUpdateField: <K extends keyof ProfileData>(field: K, value: ProfileData[K]) => void;
  onUpdateSocialLink: (key: keyof SocialLinks, value: string) => void;
  onAddSkill: (skill: string) => void;
  onRemoveSkill: (skill: string) => void;
  onAddProject: () => void;
  onUpdateProject: (id: string, field: keyof Omit<Project, 'id'>, value: string) => void;
  onRemoveProject: (id: string) => void;
}

export function BuilderForm({
  profile,
  onUpdateField,
  onUpdateSocialLink,
  onAddSkill,
  onRemoveSkill,
  onAddProject,
  onUpdateProject,
  onRemoveProject,
}: BuilderFormProps) {
  const [skillInput, setSkillInput] = useState('');

  const handleSkillKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      if (skillInput.trim()) {
        onAddSkill(skillInput.trim());
        setSkillInput('');
      }
    }
  };

  const handleAddSkillClick = () => {
    if (skillInput.trim()) {
      onAddSkill(skillInput.trim());
      setSkillInput('');
    }
  };

  return (
    <div className="space-y-8">
      {/* Profile Section */}
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold tracking-widest uppercase text-primary">01</span>
          <h2 className="font-display text-lg font-700 text-foreground">Profile</h2>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold tracking-wider uppercase text-cream-dim">Full Name</Label>
            <Input
              value={profile.name}
              onChange={(e) => onUpdateField('name', e.target.value)}
              placeholder="Jane Doe"
              className="bg-ink-700 border-ink-600 text-foreground placeholder:text-cream-dim/40 focus:border-primary focus:ring-primary/20 rounded-sharp"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold tracking-wider uppercase text-cream-dim">Tagline</Label>
            <Input
              value={profile.tagline}
              onChange={(e) => onUpdateField('tagline', e.target.value)}
              placeholder="Full-Stack Developer & Designer"
              className="bg-ink-700 border-ink-600 text-foreground placeholder:text-cream-dim/40 focus:border-primary focus:ring-primary/20 rounded-sharp"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold tracking-wider uppercase text-cream-dim">Bio</Label>
            <Textarea
              value={profile.bio}
              onChange={(e) => onUpdateField('bio', e.target.value)}
              placeholder="Tell the world about yourself..."
              rows={3}
              className="bg-ink-700 border-ink-600 text-foreground placeholder:text-cream-dim/40 focus:border-primary focus:ring-primary/20 rounded-sharp resize-none"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold tracking-wider uppercase text-cream-dim">Profile Photo URL</Label>
            <Input
              value={profile.photoURL}
              onChange={(e) => onUpdateField('photoURL', e.target.value)}
              placeholder="https://example.com/photo.jpg"
              className="bg-ink-700 border-ink-600 text-foreground placeholder:text-cream-dim/40 focus:border-primary focus:ring-primary/20 rounded-sharp"
            />
          </div>
        </div>
      </div>

      <Separator className="bg-ink-600" />

      {/* Social Links */}
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold tracking-widest uppercase text-primary">02</span>
          <h2 className="font-display text-lg font-700 text-foreground">Social Links</h2>
        </div>

        <div className="space-y-3">
          {[
            { key: 'github' as const, icon: Github, placeholder: 'https://github.com/username', label: 'GitHub' },
            { key: 'linkedin' as const, icon: Linkedin, placeholder: 'https://linkedin.com/in/username', label: 'LinkedIn' },
            { key: 'twitter' as const, icon: Twitter, placeholder: 'https://twitter.com/username', label: 'Twitter / X' },
            { key: 'website' as const, icon: Globe, placeholder: 'https://yourwebsite.com', label: 'Website' },
            { key: 'email' as const, icon: Mail, placeholder: 'hello@example.com', label: 'Email' },
          ].map(({ key, icon: Icon, placeholder, label }) => (
            <div key={key} className="flex items-center gap-2">
              <div className="w-8 h-8 flex items-center justify-center text-cream-dim flex-shrink-0">
                <Icon size={15} />
              </div>
              <Input
                value={profile.socialLinks[key]}
                onChange={(e) => onUpdateSocialLink(key, e.target.value)}
                placeholder={placeholder}
                aria-label={label}
                className="bg-ink-700 border-ink-600 text-foreground placeholder:text-cream-dim/40 focus:border-primary focus:ring-primary/20 rounded-sharp text-sm"
              />
            </div>
          ))}
        </div>
      </div>

      <Separator className="bg-ink-600" />

      {/* Skills */}
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold tracking-widest uppercase text-primary">03</span>
          <h2 className="font-display text-lg font-700 text-foreground">Skills</h2>
        </div>

        <div className="flex gap-2">
          <Input
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={handleSkillKeyDown}
            placeholder="React, TypeScript, Design..."
            className="bg-ink-700 border-ink-600 text-foreground placeholder:text-cream-dim/40 focus:border-primary focus:ring-primary/20 rounded-sharp"
          />
          <Button
            onClick={handleAddSkillClick}
            size="icon"
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-sharp flex-shrink-0"
          >
            <Plus size={16} />
          </Button>
        </div>

        {profile.skills.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-ink-700 border border-ink-600 text-sm text-foreground rounded-sharp"
              >
                {skill}
                <button
                  onClick={() => onRemoveSkill(skill)}
                  className="text-cream-dim hover:text-primary transition-colors"
                  aria-label={`Remove ${skill}`}
                >
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
        )}

        {profile.skills.length === 0 && (
          <p className="text-xs text-cream-dim/50 italic">Press Enter or comma to add a skill</p>
        )}
      </div>

      <Separator className="bg-ink-600" />

      {/* Projects */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold tracking-widest uppercase text-primary">04</span>
            <h2 className="font-display text-lg font-700 text-foreground">Projects</h2>
          </div>
          <Button
            onClick={onAddProject}
            size="sm"
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-sharp text-xs tracking-wider uppercase font-semibold"
          >
            <Plus size={13} className="mr-1" />
            Add Project
          </Button>
        </div>

        {profile.projects.length === 0 && (
          <p className="text-xs text-cream-dim/50 italic">No projects yet. Click "Add Project" to get started.</p>
        )}

        <div className="space-y-4">
          {profile.projects.map((project, index) => (
            <div key={project.id} className="bg-ink-700 border border-ink-600 p-4 space-y-3 rounded-sharp">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-widest uppercase text-primary/70">
                  Project {index + 1}
                </span>
                <button
                  onClick={() => onRemoveProject(project.id)}
                  className="text-cream-dim/50 hover:text-destructive transition-colors"
                  aria-label="Remove project"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <Input
                value={project.title}
                onChange={(e) => onUpdateProject(project.id, 'title', e.target.value)}
                placeholder="Project Title"
                className="bg-ink-800 border-ink-600 text-foreground placeholder:text-cream-dim/40 focus:border-primary focus:ring-primary/20 rounded-sharp text-sm"
              />

              <Textarea
                value={project.description}
                onChange={(e) => onUpdateProject(project.id, 'description', e.target.value)}
                placeholder="Brief description of the project..."
                rows={2}
                className="bg-ink-800 border-ink-600 text-foreground placeholder:text-cream-dim/40 focus:border-primary focus:ring-primary/20 rounded-sharp resize-none text-sm"
              />

              <Input
                value={project.link}
                onChange={(e) => onUpdateProject(project.id, 'link', e.target.value)}
                placeholder="https://github.com/you/project"
                className="bg-ink-800 border-ink-600 text-foreground placeholder:text-cream-dim/40 focus:border-primary focus:ring-primary/20 rounded-sharp text-sm"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
