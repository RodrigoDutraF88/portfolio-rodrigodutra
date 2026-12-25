export const motifs = ["arc", "disc", "pipe", "half"] as const;

export type Motif = (typeof motifs)[number];

export type Tone = "blue" | "paper" | "sky" | "earth";

export type TileSpec = { motif: Motif; tone: Tone; turn: number };

type Weights<T extends string> = Partial<Record<T, number>>;

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  }
  return h >>> 0;
}

// mulberry32, seeded so server and client render the same wall
function random(seed: string): () => number {
  let a = hash(seed);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T extends string>(weights: Weights<T>, roll: number): T {
  const entries = Object.entries(weights) as [T, number][];
  const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
  let left = roll * total;
  const hit = entries.find(([, weight]) => (left -= weight) < 0) ?? entries.at(-1);
  if (!hit) throw new Error("layTiles needs at least one motif and one tone");
  return hit[0];
}

export function layTiles(
  seed: string,
  count: number,
  motifWeights: Weights<Motif>,
  toneWeights: Weights<Tone>,
): TileSpec[] {
  const next = random(seed);
  return Array.from({ length: count }, () => ({
    motif: pick(motifWeights, next()),
    tone: pick(toneWeights, next()),
    turn: Math.floor(next() * 4),
  }));
}
