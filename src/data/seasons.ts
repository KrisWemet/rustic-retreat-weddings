import content from "@/data/site-content.json";

type Package = (typeof content.packages.packages)[number];
type SeasonInfo = { weekendsLeft?: number; months: string; status?: string };

const seasonInfo: Record<string, SeasonInfo> = content.packages.seasons;

// Only seasons with published pricing are listed here.
export const SEASONS = ["2027"] as const;
export type Season = (typeof SEASONS)[number];

export const priceFor = (pkg: Package, _season: Season) => pkg.price;

export const weekendsLeft = (season: Season) => seasonInfo[season]?.weekendsLeft;

export const isSoldOut = (season: Season) => weekendsLeft(season) === 0;

// Show the earliest season that still has dates open.
export const DEFAULT_SEASON: Season = SEASONS.find((season) => !isSoldOut(season)) ?? SEASONS[SEASONS.length - 1];

export const seasonNote = (season: Season) => {
  const info = seasonInfo[season];
  const left = info?.weekendsLeft;
  if (left === 0) return `${season} is fully booked.`;
  return left === undefined ? info?.status ?? "" : `Only ${left} weekend${left === 1 ? "" : "s"} left for ${info.months} ${season}.`;
};
