import { BrandLogo } from './brand-logo';
import { LanguageMenu } from './language-menu';

export function LoginPageHeader({ title }: { title: string }) {
  return (
    <header className="absolute inset-x-0 top-3 z-20 flex flex-col gap-4 px-4 pt-6 text-text-primary sm:px-10 sm:pt-10">
      <div className="flex items-center justify-between gap-4">
        <BrandLogo className="sm:h-9" />
        <LanguageMenu />
      </div>
      <h1 className="text-center text-3xl font-medium sm:text-4xl">{title}</h1>
    </header>
  );
}
