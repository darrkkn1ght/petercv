'use client';

import { useState } from 'react';
import { siteConfig } from '@/data/site';

interface CopyEmailButtonProps {
  className?: string;
  label?: string;
  showIcon?: boolean;
}

export default function CopyEmailButton({
  className = '',
  label,
  showIcon = true,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-2 cursor-pointer transition-colors ${className}`}
      aria-label={`Copy email address ${siteConfig.email}`}
    >
      {showIcon && (
        <span className="inline-flex items-center justify-center">
          {copied ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--emerald)]">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
          )}
        </span>
      )}
      <span>{copied ? 'Copied to clipboard' : label ?? siteConfig.email}</span>
    </button>
  );
}
