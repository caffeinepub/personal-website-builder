import React from 'react';
import { Save, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useSaveState } from '../hooks/useQueries';
import { serializeForBackend } from '../hooks/useProfileData';
import type { ProfileData } from '../hooks/useProfileData';

interface SaveButtonProps {
  profile: ProfileData;
}

export function SaveButton({ profile }: SaveButtonProps) {
  const { mutateAsync: saveState, isPending } = useSaveState();

  const handleSave = async () => {
    try {
      const serialized = serializeForBackend(profile);
      await saveState({
        dataProviders: [
          {
            __kind__: 'localJSON',
            localJSON: {
              id: 'profile',
              name: 'Profile Data',
              content: serialized,
            },
          },
        ],
        variableDefinitions: [],
        widgets: [],
        pages: [],
        alignmentLines: [],
        transformations: [],
        pendingSourceElementId: undefined,
      });
      toast.success('Progress saved!', {
        description: 'Your profile data has been saved to the cloud.',
        duration: 3000,
      });
    } catch {
      toast.error('Failed to save', {
        description: 'Could not save your progress. Please try again.',
      });
    }
  };

  return (
    <Button
      onClick={handleSave}
      disabled={isPending}
      size="sm"
      className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-sharp text-xs tracking-wider uppercase font-semibold"
    >
      {isPending ? (
        <>
          <Loader2 size={13} className="mr-1.5 animate-spin" />
          Saving...
        </>
      ) : (
        <>
          <Save size={13} className="mr-1.5" />
          Save
        </>
      )}
    </Button>
  );
}
