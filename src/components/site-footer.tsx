import { getTranslations } from "next-intl/server";
import { site } from "@/lib/site";

export async function SiteFooter() {
  const t = await getTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="band bg-earth pb-10">
      <div className="wrap flex flex-wrap items-start justify-between gap-4 border-t-2 border-white/40 pt-8">
        <p>
          © {year} {site.name}
        </p>
        <a href="#top" className="-my-3 py-3 font-semibold underline underline-offset-4">
          {t("backToTop")}
        </a>
      </div>
    </footer>
  );
}
