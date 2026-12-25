"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Command, useCommandState } from "cmdk";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { externalLinks, sections } from "@/lib/site";
import { toggleTheme } from "@/lib/theme";

const localeNames: Record<string, string> = {
  pt: "Português",
  en: "English",
  it: "Italiano",
};

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const returnFocusTo = useRef<Element | null>(null);
  const t = useTranslations("palette");
  const tNav = useTranslations("nav");
  const router = useRouter();
  const pathname = usePathname();
  const activeLocale = useLocale();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        if (!open) returnFocusTo.current = document.activeElement;
        setOpen(!open);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // The dialog has no Radix trigger, so focus has to be put back by hand.
  useEffect(() => {
    if (!open) return;
    return () => {
      const target = returnFocusTo.current;
      if (target instanceof HTMLElement) {
        setTimeout(() => target.focus({ preventScroll: true }));
      }
    };
  }, [open]);

  const runCommand = useCallback((action: () => void) => {
    setOpen(false);
    action();
  }, []);

  const navigate = useCallback(
    (action: () => void) => {
      returnFocusTo.current = null;
      runCommand(action);
    },
    [runCommand],
  );

  return (
    <>
      <button
        type="button"
        onClick={(event) => {
          returnFocusTo.current = event.currentTarget;
          setOpen(true);
        }}
        aria-label={t("trigger")}
        title={t("trigger")}
        className="hover:text-accent grid size-11 cursor-pointer place-items-center"
      >
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="M15.5 15.5 21 21" />
        </svg>
      </button>

      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label={t("trigger")}
        className="bg-background border-accent overflow-hidden border-2"
      >
        <Command.Input
          placeholder={t("placeholder")}
          className="text-foreground placeholder:text-muted w-full border-b border-[var(--border)] bg-transparent px-5 py-4 text-base outline-none"
        />
        <EmptyStatus>{t("empty")}</EmptyStatus>
        <Command.List label={t("results")} className="max-h-[min(20rem,50vh)] overflow-y-auto p-2">
          <Command.Group heading={t("navigate")}>
            <Item onSelect={() => navigate(() => router.push("/"))}>{t("home")}</Item>
            {sections.map((id) => (
              <Item key={id} onSelect={() => navigate(() => router.push(`/#${id}`))}>
                {tNav(id)}
              </Item>
            ))}
            <Item onSelect={() => navigate(() => router.push("/styleguide"))}>
              {t("styleGuide")}
            </Item>
          </Command.Group>

          <Command.Group heading={t("language")}>
            {routing.locales.map((locale) => (
              <Item
                key={locale}
                onSelect={() => navigate(() => router.replace(pathname, { locale }))}
              >
                {localeNames[locale]}
                {locale === activeLocale ? (
                  <>
                    <span aria-hidden="true">&nbsp;✓</span>
                    <span className="sr-only"> ({t("current")})</span>
                  </>
                ) : null}
              </Item>
            ))}
          </Command.Group>

          <Command.Group heading={t("theme")}>
            <Item onSelect={() => runCommand(toggleTheme)}>{t("toggleTheme")}</Item>
          </Command.Group>

          <Command.Group heading={t("links")}>
            {externalLinks.map((link) => (
              <Item
                key={link.href}
                onSelect={() =>
                  runCommand(() => window.open(link.href, "_blank", "noopener,noreferrer"))
                }
              >
                {link.label}
              </Item>
            ))}
          </Command.Group>
        </Command.List>
      </Command.Dialog>
    </>
  );
}

function EmptyStatus({ children }: { children: React.ReactNode }) {
  const isEmpty = useCommandState((state) => state.search !== "" && state.filtered.count === 0);

  return (
    <div role="status">
      {isEmpty ? <p className="text-muted px-4 pt-8 pb-6 text-center">{children}</p> : null}
    </div>
  );
}

function Item({ children, onSelect }: { children: React.ReactNode; onSelect: () => void }) {
  return (
    <Command.Item onSelect={onSelect} className="flex min-h-11 items-center px-3">
      {children}
    </Command.Item>
  );
}
