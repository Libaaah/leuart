import React from 'react';

interface LogoProps {
  className?: string;
  src?: string;
}

export const Logo: React.FC<LogoProps> = ({
  className = "h-12 md:h-16",
  src = "/images/LEUART-LOGO-BEIGE-04.png",
}) => {
  return (
    <div className={`flex items-center justify-center ${className} min-w-[200px]`}>
      <img
        src={src}
        alt="Leuart Interior Architecture"
        className="h-full w-full object-contain block"
        loading="eager"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          // Robust fallback: if the provided src fails, try root path or default variant
          if (!target.dataset.triedFallback) {
            target.src = src.startsWith('/') ? src.substring(1) : '/' + src;
            target.dataset.triedFallback = 'true';
          } else if (target.src !== 'images/LEUART-LOGO--04.png') {
            // Final fallback to the primary logo if the specific variant is missing
            target.src = 'images/LEUART-LOGO--04.png';
          }
        }}
      />
    </div>
  );
};