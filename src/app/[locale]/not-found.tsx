import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <div className="wrap py-20 lg:py-28">
      <h1 className="display text-4xl wrap-anywhere sm:text-6xl">{t("title")}</h1>
      <p className="mt-6 max-w-[52ch] text-lg">{t("body")}</p>
      <Link href="/" className="btn btn-primary mt-8">
        {t("back")}
      </Link>
    </div>
  );
}
