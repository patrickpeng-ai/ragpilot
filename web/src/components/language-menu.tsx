import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { changeLanguageAsync, supportedLanguages } from '@/locales/config';
import { LucideChevronDown, LucideLanguages } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function LanguageMenu({
  compact = false,
  onChange = changeLanguageAsync,
}: {
  compact?: boolean;
  onChange?: (language: string) => void | Promise<void>;
}) {
  const { t, i18n } = useTranslation();
  const currentLanguage =
    supportedLanguages.find(({ code }) => code === i18n.language) ??
    supportedLanguages.find(({ code }) => code === i18n.resolvedLanguage);
  const label = currentLanguage?.displayName ?? t('common.language');

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className={compact ? 'size-10 px-0' : 'size-auto gap-1 px-4'}
          aria-label={compact ? label : undefined}
        >
          {compact ? (
            <LucideLanguages className="size-5" aria-hidden="true" />
          ) : (
            <>
              {label}
              <LucideChevronDown className="size-[1em]" aria-hidden="true" />
            </>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="max-h-[var(--radix-dropdown-menu-content-available-height)] overflow-y-auto"
      >
        <DropdownMenuRadioGroup
          value={currentLanguage?.code}
          onValueChange={onChange}
        >
          {supportedLanguages.map(({ code, displayName }) => (
            <DropdownMenuRadioItem key={code} value={code}>
              {displayName}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
