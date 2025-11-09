"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";

interface OptimizedImageProps extends Omit<ImageProps, "onLoad"> {
  /**
   * Aspect ratio to prevent layout shift (e.g., "16/9", "4/3", "1/1")
   */
  aspectRatio?: string;
  /**
   * Show blur placeholder while loading
   */
  showPlaceholder?: boolean;
}

/**
 * Optimized image component with automatic lazy loading and layout shift prevention
 * Enforces width/height attributes and provides blur placeholder for better UX
 */
export default function OptimizedImage({
  aspectRatio,
  showPlaceholder = true,
  className = "",
  alt,
  ...props
}: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(true);

  // Calculate padding for aspect ratio container
  const getPaddingTop = () => {
    if (!aspectRatio) return undefined;
    const [width, height] = aspectRatio.split("/").map(Number);
    return `${(height / width) * 100}%`;
  };

  const paddingTop = getPaddingTop();

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={paddingTop ? { paddingTop } : undefined}
    >
      <Image
        {...props}
        alt={alt}
        className={`transition-opacity duration-300 ${
          isLoading && showPlaceholder ? "opacity-0" : "opacity-100"
        } ${paddingTop ? "absolute inset-0 w-full h-full object-cover" : ""}`}
        onLoad={() => setIsLoading(false)}
        loading={props.priority ? undefined : "lazy"}
        placeholder={showPlaceholder ? "blur" : undefined}
        blurDataURL={
          showPlaceholder
            ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiNGOUZBRkIiLz48L3N2Zz4="
            : undefined
        }
      />
      {isLoading && showPlaceholder && (
        <div className="absolute inset-0 bg-gp-soft animate-pulse" />
      )}
    </div>
  );
}
