"use client";
import { useState } from "react";

/** Plain <img> with a quiet tonal fallback so a broken photo never breaks the layout. */
export default function SafeImage({ src, alt, className = "" }: { src?: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed)
    return (
      <div className={`flex items-center justify-center bg-sand text-[10px] uppercase tracking-[0.3em] text-muted ${className}`}>
        Nova
      </div>
    );
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} />;
}
