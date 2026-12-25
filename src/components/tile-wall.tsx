"use client";

import { useRef, type MouseEvent, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

const STEP_MS = 45;

const NEIGHBOURS: [number, number][] = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

function turnTile(tile: SVGElement, quarters: number, delay: number) {
  const current = Number(tile.style.getPropertyValue("--turn")) || 0;
  tile.style.setProperty("--delay", `${delay}ms`);
  tile.style.setProperty("--turn", String(current + quarters));
}

// BFS from the clicked tile
function spread(wall: HTMLElement, origin: Element, quarters: () => number) {
  const box = wall.getBoundingClientRect();
  const size = parseFloat(getComputedStyle(wall).gridTemplateColumns);
  if (!size) return;

  const cells = new Map<string, SVGElement>();
  let start = "";

  for (const tile of wall.querySelectorAll<SVGElement>(".tile")) {
    const rect = tile.getBoundingClientRect();
    if (!rect.width) continue;
    // the center doesn't move while a tile is rotating
    const col = Math.floor((rect.left + rect.width / 2 - box.left) / size);
    const row = Math.floor((rect.top + rect.height / 2 - box.top) / size);
    cells.set(`${col},${row}`, tile);
    if (tile === origin) start = `${col},${row}`;
  }

  const seen = new Set([start]);
  let level = [start];
  for (let depth = 0; level.length > 0; depth++) {
    const nextLevel: string[] = [];
    for (const key of level) {
      const tile = cells.get(key);
      if (tile) turnTile(tile, quarters(), depth * STEP_MS);
      const [col = 0, row = 0] = key.split(",").map(Number);
      for (const [dc, dr] of NEIGHBOURS) {
        const neighbour = `${col + dc},${row + dr}`;
        if (cells.has(neighbour) && !seen.has(neighbour)) {
          seen.add(neighbour);
          nextLevel.push(neighbour);
        }
      }
    }
    level = nextLevel;
  }
}

export function TileWall({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  function onPointerOver(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    const tile = (event.target as Element).closest<SVGElement>(".tile");
    const from = event.relatedTarget as Element | null;
    if (tile && from?.closest?.(".tile") !== tile) turnTile(tile, 1, 0);
  }

  function onClick(event: MouseEvent) {
    const wall = ref.current;
    const origin = (event.target as Element).closest(".tile");
    if (!wall || !origin) return;
    spread(wall, origin, () => 1 + Math.floor(Math.random() * 3));
  }

  return (
    <div className="wall-host">
      <div
        ref={ref}
        className={cn("wall", className)}
        onPointerOver={onPointerOver}
        onClick={onClick}
      >
        {children}
      </div>
    </div>
  );
}
