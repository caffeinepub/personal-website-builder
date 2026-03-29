import { useState, useEffect, useCallback } from 'react';
import { useGetState } from './useQueries';

export interface SocialLinks {
  github: string;
  linkedin: string;
  twitter: string;
  website: string;
  email: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  link: string;
}

export interface ProfileData {
  name: string;
  tagline: string;
  bio: string;
  photoURL: string;
  socialLinks: SocialLinks;
  skills: string[];
  projects: Project[];
}

const DEFAULT_PROFILE: ProfileData = {
  name: '',
  tagline: '',
  bio: '',
  photoURL: '',
  socialLinks: {
    github: '',
    linkedin: '',
    twitter: '',
    website: '',
    email: '',
  },
  skills: [],
  projects: [],
};

function deserializeFromBackend(raw: string): ProfileData {
  try {
    const parsed = JSON.parse(raw);
    return {
      name: parsed.name ?? '',
      tagline: parsed.tagline ?? '',
      bio: parsed.bio ?? '',
      photoURL: parsed.photoURL ?? '',
      socialLinks: {
        github: parsed.socialLinks?.github ?? '',
        linkedin: parsed.socialLinks?.linkedin ?? '',
        twitter: parsed.socialLinks?.twitter ?? '',
        website: parsed.socialLinks?.website ?? '',
        email: parsed.socialLinks?.email ?? '',
      },
      skills: Array.isArray(parsed.skills) ? parsed.skills : [],
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function serializeForBackend(profile: ProfileData): string {
  return JSON.stringify(profile);
}

export function useProfileData() {
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE);
  const [isLoaded, setIsLoaded] = useState(false);
  const { data: backendState, isSuccess } = useGetState();

  // Load from backend on mount
  useEffect(() => {
    if (isSuccess && !isLoaded) {
      if (backendState) {
        // The profile data is stored in the dataProviders field as JSON
        const provider = backendState.dataProviders.find(
          (p) => p.__kind__ === 'localJSON' && p.localJSON.id === 'profile'
        );
        if (provider && provider.__kind__ === 'localJSON') {
          const loaded = deserializeFromBackend(provider.localJSON.content);
          setProfile(loaded);
        }
      }
      setIsLoaded(true);
    }
  }, [backendState, isSuccess, isLoaded]);

  const updateField = useCallback(<K extends keyof ProfileData>(field: K, value: ProfileData[K]) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  }, []);

  const updateSocialLink = useCallback((key: keyof SocialLinks, value: string) => {
    setProfile((prev) => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [key]: value },
    }));
  }, []);

  const addSkill = useCallback((skill: string) => {
    const trimmed = skill.trim();
    if (!trimmed) return;
    setProfile((prev) => {
      if (prev.skills.includes(trimmed)) return prev;
      return { ...prev, skills: [...prev.skills, trimmed] };
    });
  }, []);

  const removeSkill = useCallback((skill: string) => {
    setProfile((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill),
    }));
  }, []);

  const addProject = useCallback(() => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      title: '',
      description: '',
      link: '',
    };
    setProfile((prev) => ({ ...prev, projects: [...prev.projects, newProject] }));
  }, []);

  const updateProject = useCallback((id: string, field: keyof Omit<Project, 'id'>, value: string) => {
    setProfile((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    }));
  }, []);

  const removeProject = useCallback((id: string) => {
    setProfile((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  }, []);

  return {
    profile,
    isLoaded,
    updateField,
    updateSocialLink,
    addSkill,
    removeSkill,
    addProject,
    updateProject,
    removeProject,
  };
}
