import { BlacklistEntry, Denomination, DenomFilter } from "./types";

export const DEFAULT_BLACKLIST: BlacklistEntry[] = [
  { id: "1", denom: "50", desde: "067250001", hasta: "067700000" },
  { id: "2", denom: "50", desde: "069050001", hasta: "069500000" },
  { id: "3", denom: "50", desde: "069500001", hasta: "069950000" },
  { id: "4", denom: "50", desde: "069950001", hasta: "070400000" },
  { id: "5", denom: "50", desde: "070400001", hasta: "070850000" },
  { id: "6", denom: "50", desde: "070850001", hasta: "071300000" },
  { id: "7", denom: "50", desde: "076310012", hasta: "085139995" },
  { id: "8", denom: "50", desde: "086400001", hasta: "086850000" },
  { id: "9", denom: "50", desde: "090900001", hasta: "091350000" },
  { id: "10", denom: "50", desde: "091800001", hasta: "092250000" },
  { id: "11", denom: "20", desde: "087280145", hasta: "091646549" },
  { id: "12", denom: "20", desde: "096650001", hasta: "097100000" },
  { id: "13", denom: "20", desde: "099800001", hasta: "100250000" },
  { id: "14", denom: "20", desde: "100250001", hasta: "100700000" },
  { id: "15", denom: "20", desde: "109250001", hasta: "109700000" },
  { id: "16", denom: "20", desde: "110600001", hasta: "111050000" },
  { id: "17", denom: "20", desde: "111050001", hasta: "111500000" },
  { id: "18", denom: "20", desde: "111950001", hasta: "112400000" },
  { id: "19", denom: "20", desde: "112400001", hasta: "112850000" },
  { id: "20", denom: "20", desde: "112850001", hasta: "113300000" },
  { id: "21", denom: "20", desde: "114200001", hasta: "114650000" },
  { id: "22", denom: "20", desde: "114650001", hasta: "115100000" },
  { id: "23", denom: "20", desde: "115100001", hasta: "115550000" },
  { id: "24", denom: "20", desde: "118700001", hasta: "119150000" },
  { id: "25", denom: "20", desde: "119150001", hasta: "119600000" },
  { id: "26", denom: "20", desde: "120500001", hasta: "120950000" },
  { id: "27", denom: "10", desde: "077100001", hasta: "077550000" },
  { id: "28", denom: "10", desde: "078000001", hasta: "078450000" },
  { id: "29", denom: "10", desde: "078900001", hasta: "096350000" },
  { id: "30", denom: "10", desde: "096350001", hasta: "096800000" },
  { id: "31", denom: "10", desde: "096800001", hasta: "097250000" },
  { id: "32", denom: "10", desde: "098150001", hasta: "098600000" },
  { id: "33", denom: "10", desde: "104900001", hasta: "105350000" },
  { id: "34", denom: "10", desde: "105350001", hasta: "105800000" },
  { id: "35", denom: "10", desde: "106700001", hasta: "107150000" },
  { id: "36", denom: "10", desde: "107600001", hasta: "108050000" },
  { id: "37", denom: "10", desde: "108050001", hasta: "108500000" },
  { id: "38", denom: "10", desde: "109400001", hasta: "109850000" },
];

export function normalizeSerial(s: string): string {
  return s.trim().toUpperCase().replace(/\s+/g, "");
}

export function filterByCuts(billetes: BlacklistEntry[], denom: string) {
  return billetes.filter((b) => b.denom === denom);
}

export function checkBlacklist(
  serial: number,
  denom: Denomination,
  blacklist: BlacklistEntry[],
): BlacklistEntry | undefined {
  const cuts = filterByCuts(blacklist, denom);
  console.log("🚀 ~ checkBlacklist ~ cuts ----->:", cuts);
  return cuts.find(
    (item) => serial >= parseInt(item.desde) && serial <= parseInt(item.hasta),
  );
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

export const DENOM_LABELS: Record<DenomFilter, string> = {
  "10": "10 Bs",
  "20": "20 Bs",
  "50": "50 Bs",
  ALL: "Todos",
};

export const DENOM_COLORS: Record<Denomination, string> = {
  "10": "#8494FF",
  "20": "#e8a020",
  "50": "#C47BE4",
};
