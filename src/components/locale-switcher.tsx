"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";

const names: Record<string, string> = {
  pt: "Português",
  en: "English",
  it: "Italiano",
};

export function LocaleSwitcher() {
  const active = useLocale();
  const pathname = usePathname();
  const t = useTranslations("palette");

  return (
    <nav aria-label={t("language")} className="flex items-center text-sm">
      {routing.locales.map((locale) => {
        const isActive = locale === active;
        return (
          <Link
            key={locale}
            href={pathname}
            locale={locale}
            hrefLang={locale}
            lang={locale}
            aria-label={`${locale.toUpperCase()} - ${names[locale]}`}
            aria-current={isActive ? "true" : undefined}
            className={cn(
              "grid size-11 place-items-center uppercase",
              isActive
                ? "text-accent font-bold underline decoration-2 underline-offset-4"
                : "text-muted hover:text-foreground",
            )}
          >
            {locale}
          </Link>
        );
      })}
    </nav>
  );
}
