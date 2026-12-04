import CongmaoLogoBlack from '@/assets/congmao-logo-black.png';
import CongmaoLogoWhite from '@/assets/congmao-logo-white.png';
import { cn } from '@/lib/utils';
import { useIsDarkTheme } from './theme-provider';

export const BrandMarkSrc = '/cm-rag-favicon.png';

export function BrandLogo({
  className,
  alt = 'Congmao Technology',
}: {
  className?: string;
  alt?: string;
}) {
  const isDarkTheme = useIsDarkTheme();

  return (
    <img
      src={isDarkTheme ? CongmaoLogoWhite : CongmaoLogoBlack}
      alt={alt}
      className={cn('h-8 w-auto', className)}
    />
  );
}
