import React from 'react';
import { BRAND_CONFIG } from '../config/brand';

interface BrandLogoProps {
  lang: 'en' | 'ar';
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  lang,
  size = 'md',
  variant = 'dark',
  showTagline = false,
}) => {
  const [imgError, setImgError] = React.useState(false);

  const sizeClasses = {
    sm: 'h-9 w-9',
    md: 'h-11 w-11',
    lg: 'h-14 w-14',
  }[size];

  const textColor = variant === 'light' ? 'text-[#F8F3EC]' : 'text-[#42291F]';
  const subTextColor = variant === 'light' ? 'text-[#EDE1D1]/80' : 'text-[#6B5347]';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {!imgError ? (
        <div
          className={`${sizeClasses} rounded-xl overflow-hidden border border-[#B88A60]/40 bg-[#EDE1D1] shadow-sm shrink-0 flex items-center justify-center`}
        >
          <img
            src={BRAND_CONFIG.logoSrc}
            alt={BRAND_CONFIG.name[lang]}
            className="h-full w-full object-cover"
            onError={() => setImgError(true)}
          />
        </div>
      ) : (
        <div
          className={`${sizeClasses} rounded-xl bg-[#42291F] text-[#F8F3EC] border border-[#B88A60] flex items-center justify-center font-display font-bold text-lg shadow-sm shrink-0`}
          aria-label={BRAND_CONFIG.name[lang]}
        >
          DG
        </div>
      )}

      <div className="flex flex-col leading-tight">
        <span className={`font-display font-bold tracking-tight text-xl ${textColor}`}>
          {BRAND_CONFIG.name[lang]}
        </span>
        {showTagline && (
          <span className={`text-xs font-medium ${subTextColor}`}>
            {BRAND_CONFIG.tagline[lang]}
          </span>
        )}
      </div>
    </div>
  );
};
