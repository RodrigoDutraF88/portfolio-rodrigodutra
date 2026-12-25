import { getLocale, getTranslations } from "next-intl/server";
import { CommandMenu } from "./command-menu";
import { LocaleSwitcher } from "./locale-switcher";
import { ThemeToggle } from "./theme-toggle";
import { Monogram } from "./tile";
import { resumeHref, sections, site } from "@/lib/site";

export async function SiteHeader() {
  const locale = await getLocale();
  const t = await getTranslations("nav");
  const tA11y = await getTranslations("a11y");

  return (
    <header className="bg-background sticky top-0 z-40">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a
          href={`/${locale}#top`}
          className="flex items-center gap-3 font-semibold"
          aria-label={site.name}
        >
          <Monogram className="size-10" />
          <span className="hidden whitespace-nowrap sm:inline md:max-lg:hidden">{site.name}</span>
        </a>

        <nav
          aria-label={tA11y("primaryNav")}
          className="hidden items-center whitespace-nowrap md:flex"
        >
          {sections.map((id) => (
            <a key={id} href={`/${locale}#${id}`} className="nav-link">
              {t(id)}
            </a>
          ))}
          <a href={resumeHref} download className="nav-link">
            {t("resume")}
          </a>
        </nav>

        <div className="flex items-center">
          <LocaleSwitcher />
          <CommandMenu />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
