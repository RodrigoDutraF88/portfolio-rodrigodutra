import { getTranslations } from "next-intl/server";
import {
  siTypescript,
  siJavascript,
  siPython,
  siC,
  siGnubash,
  siHtml5,
  siNextdotjs,
  siReact,
  siNestjs,
  siExpress,
  siNodedotjs,
  siTailwindcss,
  siTrpc,
  siPrisma,
  siPostgresql,
  siMysql,
  siSqlite,
  siGit,
  siGithubactions,
  siDocker,
  siLinux,
  siTraefikproxy,
  siPrometheus,
  siGrafana,
  type SimpleIcon,
} from "simple-icons";
import { Tile } from "@/components/tile";
import { layTiles } from "@/lib/tiles";
import { cn } from "@/lib/cn";

type Skill = { label: string; icon?: SimpleIcon };

const ic = (icon: SimpleIcon, label?: string): Skill => ({ label: label ?? icon.title, icon });
const txt = (label: string): Skill => ({ label });

const groups: { id: string; items: Skill[] }[] = [
  {
    id: "languages",
    items: [
      ic(siTypescript),
      ic(siJavascript),
      ic(siPython),
      ic(siC),
      txt("C#"),
      txt("SQL"),
      txt("PL/SQL"),
      ic(siGnubash, "Bash"),
      ic(siHtml5, "HTML/CSS"),
    ],
  },
  {
    id: "frameworks",
    items: [
      ic(siNextdotjs),
      ic(siReact),
      ic(siNestjs),
      ic(siExpress),
      ic(siNodedotjs),
      ic(siTailwindcss, "Tailwind CSS"),
      ic(siTrpc),
      ic(siPrisma),
      txt("Auth.js"),
    ],
  },
  {
    id: "databases",
    items: [ic(siPostgresql), ic(siMysql), ic(siSqlite)],
  },
  {
    id: "tools",
    items: [
      ic(siGit),
      ic(siGithubactions),
      ic(siDocker),
      ic(siDocker, "Docker Compose"),
      ic(siLinux),
      ic(siTraefikproxy, "Traefik"),
      ic(siPrometheus),
      ic(siGrafana),
    ],
  },
];

// Same columns as .skill-wall in globals.css
const COLS = { phone: 3, tablet: 5, desktop: 9 };
const gapsAt = (cols: number, items: number) => (cols - (items % cols)) % cols;

export async function Skills() {
  const t = await getTranslations("skills");

  return (
    <section id="skills" className="band bg-cobalt py-20 lg:py-28">
      <div className="wrap">
        <h2 className="display text-4xl wrap-anywhere first-letter:uppercase sm:text-6xl">
          {t("label")}
        </h2>

        <div className="mt-12 grid gap-14 lg:mt-16">
          {groups.map((group) => {
            const count = group.items.length;
            const phone = gapsAt(COLS.phone, count);
            const tablet = gapsAt(COLS.tablet, count);
            const desktop = gapsAt(COLS.desktop, count);
            const fillers = layTiles(
              `skills-${group.id}`,
              Math.max(phone, tablet, desktop),
              { arc: 5, disc: 2, pipe: 1, half: 2 },
              { blue: 1 },
            );

            return (
              <div key={group.id} className="grid gap-6 xl:grid-cols-[1fr_3fr] xl:gap-12">
                <div>
                  <h3 className="text-2xl font-semibold">{t(`groups.${group.id}`)}</h3>
                  <p className="mt-2 max-w-[44ch]">{t(`context.${group.id}`)}</p>
                </div>

                <div className="skill-wall">
                  <ul className="contents">
                    {group.items.map((skill) => (
                      <li key={skill.label} className="skill">
                        {skill.icon ? (
                          <svg
                            viewBox="0 0 24 24"
                            className="size-7 lg:size-8"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d={skill.icon.path} />
                          </svg>
                        ) : null}
                        <span className={cn(!skill.icon && "display text-lg")}>{skill.label}</span>
                      </li>
                    ))}
                  </ul>
                  {fillers.map((tile, index) => (
                    <Tile
                      key={index}
                      tile={tile}
                      className={cn(
                        "on-band",
                        index >= phone && "max-md:hidden",
                        index >= tablet && "md:max-lg:hidden",
                        index >= desktop && "lg:hidden",
                      )}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
