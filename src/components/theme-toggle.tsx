"use client";

import { useTranslations } from "next-intl";
import { toggleTheme } from "@/lib/theme";

export function ThemeToggle() {
  const t = useTranslations("palette");

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={t("toggleTheme")}
      title={t("toggleTheme")}
      className="hover:text-accent -mr-2 grid size-11 cursor-pointer place-items-center"
    >
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        aria-hidden="true"
        className="theme-icon"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3A9 9 0 0 1 12 21Z" fill="currentColor" stroke="none" />
      </svg>
    </button>
  );
}
