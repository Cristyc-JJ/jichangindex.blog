import React from 'react';
import type { BrandRecord } from '../types/brand';

interface RegisterLinkProps {
  brand: BrandRecord;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

const pickRandomUrl = (brand: BrandRecord): string => {
  const pool = brand.registerUrls;
  if (pool && pool.length > 1) {
    return pool[Math.floor(Math.random() * pool.length)];
  }
  return brand.registerUrl;
};

export const RegisterLink: React.FC<RegisterLinkProps> = ({
  brand,
  className,
  style,
  children,
}) => {
  const hasRotation = Boolean(brand.registerUrls && brand.registerUrls.length > 1);
  const rel = brand.isSponsored
    ? 'nofollow sponsored noopener noreferrer'
    : 'nofollow noopener noreferrer';

  const randomizeHref = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (hasRotation) {
      e.currentTarget.href = pickRandomUrl(brand);
    }
  };

  return (
    <a
      href={brand.registerUrl}
      target="_blank"
      rel={rel}
      className={className}
      style={style}
      onClick={randomizeHref}
      onAuxClick={randomizeHref}
      onContextMenu={randomizeHref}
    >
      {children}
    </a>
  );
};
