import React, { useState } from 'react';
import type { BrandRecord } from '../types/brand';

interface BrandLogoProps {
  brand: Pick<BrandRecord, 'nameZh' | 'nameEn' | 'logoUrl' | 'logoStatus' | 'isFeatured'>;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ brand, size = 'md', className = '' }) => {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(brand.logoUrl) && !failed;
  const monogram = (brand.nameEn?.slice(0, 1) || brand.nameZh.slice(0, 1)).toUpperCase();

  if (showImage) {
    return (
      <div className={`brand-logo brand-logo--${size} ${className}`}>
        <img
          src={brand.logoUrl}
          alt={`${brand.nameZh} 品牌 Logo`}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`brand-logo brand-logo--${size} brand-logo--fallback ${className}`}
      role="img"
      aria-label={`${brand.nameZh} 文字标识`}
    >
      {monogram}
    </div>
  );
};
