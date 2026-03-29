import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { generateHTML } from '../utils/generateHTML';
import type { ProfileData } from '../hooks/useProfileData';

interface ExportButtonProps {
  profile: ProfileData;
}

export function ExportButton({ profile }: ExportButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      const html = generateHTML(profile);
      await navigator.clipboard.writeText(html);
      setCopied(true);
      toast.success('HTML copied to clipboard!', {
        description: 'Paste it into a .html file and open it in your browser.',
        duration: 4000,
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error('Failed to copy HTML', {
        description: 'Please try again or check clipboard permissions.',
      });
    }
  };

  return (
    <Button
      onClick={handleCopy}
      variant="outline"
      size="sm"
      className="border-primary/60 text-primary hover:bg-primary hover:text-primary-foreground rounded-sharp text-xs tracking-wider uppercase font-semibold transition-all"
    >
      {copied ? (
        <>
          <Check size={13} className="mr-1.5" />
          Copied!
        </>
      ) : (
        <>
          <Copy size={13} className="mr-1.5" />
          Copy HTML
        </>
      )}
    </Button>
  );
}
