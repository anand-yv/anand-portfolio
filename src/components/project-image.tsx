"use client";

import * as React from "react";
import Image, { type ImageProps } from "next/image";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * A project screenshot that fails quietly: if the file cannot be loaded, a plain panel takes its
 * place instead of the browser's broken-image icon. `className` sizes both.
 */
export function ProjectImage({
  src,
  alt,
  className,
  compact = false,
  ...props
}: Omit<ImageProps, "src" | "alt"> & { src: string; alt: string; /** Icon only, for thumbnails. */ compact?: boolean }) {
  // The source that failed, so a different one gets its own chance.
  const [failed, setFailed] = React.useState<string | null>(null);

  // An image can fail before React is listening; this catches that when it attaches.
  const check = React.useCallback(
    (img: HTMLImageElement | null) => {
      if (img?.complete && !img.naturalWidth) setFailed(src);
    },
    [src]
  );

  if (failed === src) {
    return (
      <span
        role={alt ? "img" : undefined}
        aria-label={alt ? `${alt} (unavailable)` : undefined}
        aria-hidden={alt ? undefined : true}
        className={cn(
          "flex flex-col items-center justify-center gap-2 bg-muted font-mono text-xs text-muted-foreground",
          !compact && "aspect-[16/10]",
          className
        )}
      >
        <ImageOff className={compact ? "size-3.5" : "size-5"} aria-hidden />
        {compact ? null : "preview unavailable"}
      </span>
    );
  }

  return <Image {...props} ref={check} src={src} alt={alt} className={className} onError={() => setFailed(src)} />;
}
