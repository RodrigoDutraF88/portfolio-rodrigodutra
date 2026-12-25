import { ImageResponse } from "next/og";
import { figures } from "@/components/tile";
import { site } from "@/lib/site";
import { layTiles, type Tone } from "@/lib/tiles";

export const alt = "Rodrigo Dutra | Full-stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TILE = 105;
const COLS = 12;
const ROWS = 6;

const paint: Record<Tone, [ground: string, figure: string]> = {
  blue: ["#1a3fd4", "#ffffff"],
  paper: ["#ffffff", "#1a3fd4"],
  sky: ["#b9ccff", "#1a3fd4"],
  earth: ["#c4400f", "#ffffff"],
};

function wall(): string {
  const tiles = layTiles(
    "rodrigo",
    COLS * ROWS,
    { arc: 10, disc: 4, pipe: 2, half: 3 },
    { blue: 12, paper: 6, sky: 3 },
  );
  const cells = tiles.map(({ motif, tone, turn }, i) => {
    const [ground, figure] = paint[tone];
    const x = (i % COLS) * 120;
    const y = Math.floor(i / COLS) * 120;
    return `<g transform="translate(${x} ${y}) rotate(${turn * 90} 60 60)"><path d="M0 0H120V120H0Z" fill="${ground}"/><path d="${figures[motif]}" fill="${figure}"/></g>`;
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${COLS * 120} ${ROWS * 120}">${cells.join("")}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

export default function Image() {
  return new ImageResponse(
    <div style={{ height: "100%", width: "100%", display: "flex", background: "#ffffff" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={wall()}
        alt=""
        width={COLS * TILE}
        height={ROWS * TILE}
        style={{ position: "absolute", top: 0, left: 0 }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: TILE * 8,
          height: TILE * 3,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#ffffff",
          color: "#0b1030",
          padding: "0 64px",
        }}
      >
        <div style={{ display: "flex", fontSize: 116, fontWeight: 700, letterSpacing: -4 }}>
          {site.name}
        </div>
        <div style={{ display: "flex", fontSize: 36, color: "#4b5273", marginTop: 16 }}>
          Full-stack developer · Software Engineering @ UnB
        </div>
      </div>
    </div>,
    size,
  );
}
