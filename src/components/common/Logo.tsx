// Logo.tsx
import type { LogoProps } from './Logo.types';

export const Logo = ({ size, src, className }: LogoProps) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-16 h-16',
    large: 'w-24 h-24',
    xl: 'w-45 h-10',
  };

  return (
    <div className={`${sizeClasses[size]} ${className || ''}`}>
      <img src={src} alt="" />
    </div>
  );
};
