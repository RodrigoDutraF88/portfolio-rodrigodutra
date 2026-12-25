import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Tile } from "@/components/tile";
import { motifs, type Tone } from "@/lib/tiles";

export const metadata: Metadata = {
  title: "Style Guide",
  description: "Design tokens and primitives for the portfolio.",
};

const colors = [
  "background",
  "surface",
  "foreground",
  "muted",
  "border",
  "accent",
  "cobalt",
  "sky",
  "earth",
];

const tones: Tone[] = ["blue", "paper", "sky", "earth"];

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="border-border border-t-2 py-12">
      <h2 className="display mb-8 text-3xl">{label}</h2>
      {children}
    </section>
  );
}

export default async function StyleGuide({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div lang="en" className="wrap py-16">
      <h1 className="display text-5xl sm:text-7xl">Style Guide</h1>
      <p className="text-muted mt-4 mb-14 max-w-[52ch] text-lg">
        The tokens and primitives the site is built from. Toggle the theme to check both.
      </p>

      <Section label="Color">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {colors.map((name) => (
            <li key={name}>
              <div
                className="border-border h-24 border-2"
                style={{ background: `var(--${name})` }}
              />
              <p className="mt-2 font-semibold">{name}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Tiles">
        <p className="text-muted mb-8 max-w-[62ch]">
          Four motifs, each in four tones. Edges always meet at the same thirds, so any rotation
          joins its neighbours.
        </p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {motifs.map((motif) => (
            <div key={motif}>
              <div className="grid grid-cols-2">
                {tones.map((tone, turn) => (
                  <Tile key={tone} tile={{ motif, tone, turn }} />
                ))}
              </div>
              <p className="mt-3 font-semibold">{motif}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section label="Type">
        <div className="grid gap-6">
          <p className="display text-6xl wrap-anywhere">Special Gothic Expanded</p>
          <p className="display text-3xl">Titles, project names, section headings</p>
          <p className="text-lg">Lead paragraph for short intros and standfirsts.</p>
          <p>Body copy, set in Special Gothic. Plain and readable for long form text.</p>
          <p className="text-muted text-sm">Small print and secondary details.</p>
        </div>
      </Section>

      <Section label="Buttons and links">
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="btn btn-primary">
            Primary action
          </button>
          <button type="button" className="btn">
            Secondary
          </button>
          <a href="#content" className="nav-link">
            Text link
          </a>
        </div>
      </Section>
    </div>
  );
}
