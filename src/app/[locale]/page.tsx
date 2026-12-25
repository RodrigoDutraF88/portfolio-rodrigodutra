import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { externalLinks, site } from "@/lib/site";
import { layTiles } from "@/lib/tiles";
import { Contact } from "@/components/contact";
import { ProjectsGrid } from "@/components/projects-grid";
import { Skills } from "@/components/skills";
import { Tile } from "@/components/tile";
import { TileWall } from "@/components/tile-wall";

// Tile count of the widest .hero-wall in globals.css
const HERO_TILES = 65;
const HORIZON_ROW = 20;

const heroTiles = layTiles(
  "rodrigo",
  HERO_TILES,
  { arc: 10, disc: 4, pipe: 2, half: 3 },
  { blue: 12, paper: 6, sky: 3 },
);

const horizonMotifs = { arc: 10, disc: 4, half: 3 };
const horizonTiles = [
  ...layTiles("sky", HORIZON_ROW, horizonMotifs, { blue: 8, earth: 1 }),
  ...layTiles("cerrado", HORIZON_ROW, horizonMotifs, { blue: 1, earth: 8 }),
];

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("hero");
  const tAbout = await getTranslations("about");
  const tProjects = await getTranslations("projects");

  const headings = tAbout.raw("headings") as string[];
  const paragraphs = tAbout.raw("paragraphs") as string[];
  const [firstName, lastName] = site.name.split(" ");

  return (
    <>
      <section id="top">
        <TileWall className="hero-wall">
          <div className="hero-photo overflow-hidden">
            <Image
              src="/rodrigo-azulejos.jpg"
              alt={site.name}
              fill
              priority
              sizes="(min-width: 60rem) 25vw, (min-width: 40rem) 30vw, 50vw"
              className="origin-bottom scale-115 object-cover object-bottom"
            />
          </div>

          <div className="hero-plate bg-background">
            <h1 className="display hero-name">
              {firstName} <br />
              {lastName}
            </h1>
            <p className="mt-4 max-w-[36ch] text-lg leading-snug text-balance sm:text-xl">
              {t("role")}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn btn-primary">
                {t("viewProjects")}
              </a>
              <a href={site.linktree} className="btn">
                {t("getInTouch")}
              </a>
              <ul className="-ml-2 flex flex-wrap">
                {externalLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nav-link !px-2"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {heroTiles.map((tile, index) => (
            <Tile key={index} tile={tile} index={index} />
          ))}
        </TileWall>
      </section>

      <section id="about" className="py-20 lg:py-28">
        <div className="wrap">
          <h2 className="display max-w-[16ch] text-4xl sm:text-6xl">{tAbout("lead")}</h2>
          <p className="text-muted mt-4 text-lg">{tAbout("location")}</p>

          <div className="mt-12 lg:mt-16">
            {paragraphs.map((paragraph, index) => (
              <div
                key={headings[index]}
                className="border-border grid gap-x-12 gap-y-3 border-t-2 py-8 lg:grid-cols-[1fr_1.4fr]"
              >
                <h3 className="display text-2xl sm:text-4xl">{headings[index]}</h3>
                <p className="max-w-[66ch] text-[1.0625rem] leading-relaxed">{paragraph}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="pb-24 lg:pb-32">
        <div className="wrap">
          <h2 className="display text-4xl first-letter:uppercase sm:text-6xl">
            {tProjects("label")}
          </h2>
          <p className="text-muted mt-4 mb-8 max-w-[52ch] text-lg">{tProjects("intro")}</p>
          <ProjectsGrid />
        </div>
      </section>

      <Skills />

      <TileWall className="horizon">
        {horizonTiles.map((tile, index) => (
          <Tile key={index} tile={tile} index={index} />
        ))}
      </TileWall>

      <Contact />
    </>
  );
}
