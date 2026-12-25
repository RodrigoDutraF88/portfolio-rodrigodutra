import { cn } from "@/lib/cn";
import type { Motif, TileSpec } from "@/lib/tiles";

export const figures: Record<Motif, string> = {
  arc: "M40 0H80A80 80 0 0 1 0 80V40A40 40 0 0 0 40 0ZM80 120H40A80 80 0 0 1 120 40V80A40 40 0 0 0 80 120Z",
  disc: "M0 0H120A120 120 0 0 1 0 120Z",
  pipe: "M0 40H120V80H0Z",
  half: "M0 120V80A60 60 0 0 1 120 80V120Z",
};

export function TileSprite() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      {Object.entries(figures).map(([motif, path]) => (
        <symbol key={motif} id={`tile-${motif}`} viewBox="0 0 120 120">
          <path d="M0 0H120V120H0Z" fill="var(--ground)" />
          <path d={path} fill="var(--figure)" />
          <path d="M0 0H120V120H0Z" fill="none" stroke="var(--grout)" strokeWidth="1.5" />
        </symbol>
      ))}
    </svg>
  );
}

export function Tile({
  tile,
  index = 0,
  className,
}: {
  tile: TileSpec;
  index?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      data-tone={tile.tone}
      className={cn("tile", className)}
      style={{ "--turn": tile.turn, "--i": index } as React.CSSProperties}
    >
      <use href={`#tile-${tile.motif}`} />
    </svg>
  );
}

export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={className}>
      <path d="M0 0H120V120H0Z" fill="var(--cobalt)" />
      <path
        d="M28 24H50V96H28ZM56 24H66A24 24 0 0 1 66 72H56ZM56 78H74A18 18 0 0 1 92 96H56Z"
        fill="#fff"
      />
    </svg>
  );
}
