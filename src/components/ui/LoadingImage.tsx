'use client';

import { useState } from 'react';
import Image, { type ImageProps } from 'next/image';

interface LoadingImageProps extends ImageProps {
  wrapperClassName?: string;
}

/** Images are visible in server HTML; a script failure must not hide product screenshots. */
export default function LoadingImage({
  wrapperClassName = '',
  className = '',
  onError,
  fill,
  ...props
}: LoadingImageProps) {
  const [failedSource, setFailedSource] = useState<ImageProps['src'] | null>(null);
  const image =
    failedSource === props.src ? (
      <div
        role="img"
        aria-label={props.alt}
        className={`flex items-center justify-center bg-neutral-100 p-4 text-center text-sm text-neutral-600 ${fill ? 'absolute inset-0' : 'w-full'}`}
        style={
          !fill && props.width && props.height
            ? { aspectRatio: `${Number(props.width)} / ${Number(props.height)}` }
            : undefined
        }
      >
        {props.alt}
      </div>
    ) : (
      <Image
        {...props}
        alt={props.alt}
        fill={fill}
        className={className}
        onError={(event) => {
          setFailedSource(props.src);
          onError?.(event);
        }}
      />
    );
  return fill ? (
    image
  ) : (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>{image}</div>
  );
}
