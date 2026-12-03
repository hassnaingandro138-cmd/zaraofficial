import React, { useEffect, useState } from 'react';

interface FashionImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  imageFilter?: string;
  loading?: 'lazy' | 'eager';
}

export const FashionImage: React.FC<FashionImageProps> = ({
  src,
  alt,
  className = '',
  objectPosition = 'center top',
  imageFilter,
  loading = 'eager'
}) => {
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
  }, [src]);

  if (errored) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFEAE2] via-[#E5DDD2] to-[#DCD2C4] text-[#6B6560] p-6 text-center ${className}`}
      >
        <span className="font-editorial text-2xl italic text-[#1A1A1A] mb-1">N</span>
        <span className="text-[11px] uppercase tracking-[0.2em]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      style={{
        objectPosition,
        filter: imageFilter && imageFilter !== 'none' ? imageFilter : undefined
      }}
      className={`w-full h-full object-cover ${className}`}
    />
  );
};
