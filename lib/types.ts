export type Denomination = "10" | "20" | "50";
export type DenomFilter = Denomination | "ALL";

export interface BlacklistEntry {
  id: string;
  desde: string;
  hasta: string;
  denom: DenomFilter;
}

export interface HistoryEntry {
  id: string;
  serial: string;
  denom: Denomination;
  valid: boolean;
  checkedAt: Date;
}

export type VerifyResult = {
  status: "valid" | "invalid" | "idle";
  serial?: string;
  denom?: Denomination;
  matchedEntry?: BlacklistEntry;
};
