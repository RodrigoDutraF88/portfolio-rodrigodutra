import { getTranslations } from "next-intl/server";
import { externalLinks, resumeHref, site } from "@/lib/site";

const contactLinks = [
  { label: "Email", href: `mailto:${site.email}`, external: false },
  { label: "WhatsApp", href: `https://wa.me/${site.whatsapp}`, external: true },
  ...externalLinks.map((link) => ({ ...link, external: true })),
];

export async function Contact() {
  const t = await getTranslations("contact");

  return (
    <section id="contact" className="band bg-earth py-20 lg:py-28">
      <div className="wrap">
        <h2 className="display max-w-[12ch] text-[clamp(2.75rem,9.5vw,8.5rem)] wrap-anywhere">
          {t("title")}
        </h2>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-2">
          <div>
            <p className="max-w-[38ch] text-xl">{t("body")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={resumeHref} download className="btn btn-primary">
                {t("resume")} <span aria-hidden="true">↓</span>
              </a>
              <a href={site.linktree} target="_blank" rel="noopener noreferrer" className="btn">
                {t("linktree")} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <ul>
            {contactLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="big-link"
                >
                  {link.label}
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
