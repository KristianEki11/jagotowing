'use client';

import React, { useState } from 'react';
import Image, { ImageProps } from 'next/image';
import { Skeleton } from './Skeleton';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SkeletonImageProps extends ImageProps {
  containerClassName?: string;
  skeletonClassName?: string;
}

export function SkeletonImage({
  src,
  alt,
  className,
  containerClassName,
  skeletonClassName,
  onLoad,
  fill,
  width,
  height,
  ...props
}: SkeletonImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[#1A1A1A]",
        fill ? "w-full h-full" : "inline-block",
        containerClassName
      )}
    >
      {!isLoaded && (
        <Skeleton
          className={cn(
            "absolute inset-0 z-10 w-full h-full rounded-none transition-opacity duration-500 ease-in-out",
            skeletonClassName
          )}
        />
      )}
      <Image
        src={src}
        alt={alt}
        fill={fill}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        onLoad={(e) => {
          setIsLoaded(true);
          if (onLoad) {
            onLoad(e);
          }
        }}
        className={cn(
          className,
          "transition-opacity duration-500 ease-in-out",
          isLoaded ? "opacity-100" : "opacity-0"
        )}
        {...props}
      />
    </div>
  );
}

export default SkeletonImage;
