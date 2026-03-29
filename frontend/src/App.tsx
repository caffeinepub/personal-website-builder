import React from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Toaster } from '@/components/ui/sonner';
import { BuilderForm } from './components/BuilderForm';
import { LivePreview } from './components/LivePreview';
import { ExportButton } from './components/ExportButton';
import { SaveButton } from './components/SaveButton';
import { useProfileData } from './hooks/useProfileData';
import { Skeleton } from '@/components/ui/skeleton';
import { Code2, Eye, Heart } from 'lucide-react';

function App() {
  const {
    profile,
    isLoaded,
    updateField,
    updateSocialLink,
    addSkill,
    removeSkill,
    addProject,
    updateProject,
    removeProject,
  } = useProfileData();

  const appId = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'personal-website-builder'
  );

  return (
    <div className="flex flex-col h-screen bg-ink-900 overflow-hidden">
      {/* Header */}
      <header className="flex-shrink-0 border-b border-ink-600 bg-ink-800 px-6 py-3 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 bg-primary flex items-center justify-center">
            <Code2 size={14} className="text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display font-800 text-base text-foreground leading-none">
              Personal Website Builder
            </h1>
            <p className="text-xs text-cream-dim/60 mt-0.5">Build your portfolio in minutes</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <SaveButton profile={profile} />
          <ExportButton profile={profile} />
        </div>
      </header>

      {/* Main Split Panel */}
      <main className="flex flex-1 overflow-hidden">
        {/* Left Panel — Editor */}
        <div className="w-full lg:w-[420px] xl:w-[460px] flex-shrink-0 border-r border-ink-600 flex flex-col bg-ink-800">
          {/* Panel Header */}
          <div className="flex-shrink-0 px-6 py-3 border-b border-ink-600 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-xs font-bold tracking-widest uppercase text-cream-dim/70">Editor</span>
          </div>

          {/* Scrollable Form */}
          <ScrollArea className="flex-1 scrollbar-thin">
            <div className="px-6 py-6">
              {!isLoaded ? (
                <div className="space-y-6">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="space-y-2">
                      <Skeleton className="h-3 w-24 bg-ink-600" />
                      <Skeleton className="h-9 w-full bg-ink-600" />
                    </div>
                  ))}
                </div>
              ) : (
                <BuilderForm
                  profile={profile}
                  onUpdateField={updateField}
                  onUpdateSocialLink={updateSocialLink}
                  onAddSkill={addSkill}
                  onRemoveSkill={removeSkill}
                  onAddProject={addProject}
                  onUpdateProject={updateProject}
                  onRemoveProject={removeProject}
                />
              )}
            </div>
          </ScrollArea>
        </div>

        {/* Right Panel — Live Preview */}
        <div className="hidden lg:flex flex-1 flex-col bg-ink-900 overflow-hidden">
          {/* Panel Header */}
          <div className="flex-shrink-0 px-6 py-3 border-b border-ink-600 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-xs font-bold tracking-widest uppercase text-cream-dim/70">Live Preview</span>
            </div>
            <div className="flex items-center gap-1.5 text-cream-dim/40">
              <Eye size={12} />
              <span className="text-xs">Updates in real time</span>
            </div>
          </div>

          {/* Preview Container */}
          <div className="flex-1 overflow-hidden p-6">
            <div className="h-full max-w-2xl mx-auto bg-ink-900 border border-ink-600 overflow-hidden shadow-2xl flex flex-col">
              {/* Browser Chrome */}
              <div className="flex-shrink-0 bg-ink-700 border-b border-ink-600 px-4 py-2 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                </div>
                <div className="flex-1 mx-3 bg-ink-600 rounded-sm px-3 py-0.5 text-xs text-cream-dim/40 truncate">
                  {profile.name ? `${profile.name.toLowerCase().replace(/\s+/g, '-')}.dev` : 'your-portfolio.dev'}
                </div>
              </div>

              {/* Preview Content */}
              <ScrollArea className="flex-1 scrollbar-thin">
                <LivePreview profile={profile} />
              </ScrollArea>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="flex-shrink-0 border-t border-ink-600 bg-ink-800 px-6 py-2.5 flex items-center justify-between">
        <p className="text-xs text-cream-dim/40">
          © {new Date().getFullYear()} Personal Website Builder
        </p>
        <p className="text-xs text-cream-dim/40 flex items-center gap-1">
          Built with <Heart size={11} className="text-primary fill-primary mx-0.5" /> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-amber-light transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>

      <Toaster
        theme="dark"
        toastOptions={{
          classNames: {
            toast: 'bg-ink-700 border-ink-600 text-foreground',
            title: 'text-foreground font-semibold',
            description: 'text-cream-dim',
            actionButton: 'bg-primary text-primary-foreground',
          },
        }}
      />
    </div>
  );
}

export default App;
