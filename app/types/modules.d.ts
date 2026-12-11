// Shared type definitions for app/ build & test TypeScript modules.

export interface JurisdictionFact {
  name: string;
  "owner-authority": string;
  provenance: string;
  "required-docs": string[];
  "gates-status"?: string;
  "human-gates"?: string[];
  [key: string]: unknown;
}

export type JurisdictionCatalog = Record<string, JurisdictionFact>;

export interface RecordRight {
  type: string;
  holder: string;
  share?: string;
  since?: string;
}

export interface LookupOwner {
  id: string;
  label: string;
  person: boolean;
}

export interface RecordReference {
  source: string;
  item: string;
  label: string;
  owners: LookupOwner[];
  retrievedAt: string;
}

export interface RegistryRecordData {
  jurisdiction: string;
  kind: string;
  address: string;
  parcel?: string;
  areaM2?: number;
  lat?: number | null;
  lon?: number | null;
  rights: RecordRight[];
  docs: string[];
  note: string;
  references: RecordReference[];
  [key: string]: unknown;
}

export interface RegistryRecordHistoryEntry {
  at: string;
  data?: RegistryRecordData;
  changed?: Record<string, unknown>;
  [key: string]: unknown;
}

export interface RegistryRecord {
  schema: string;
  id: string;
  status: string;
  official: boolean;
  data: RegistryRecordData;
  history: RegistryRecordHistoryEntry[];
}

export interface ClosingParty {
  role: string;
  name: string;
}

export interface ClosingEvent {
  at: string;
  kind: string;
  party?: number;
  verdict?: string;
  by?: string;
  role?: string;
  reason?: string;
  reference?: string;
  disposition?: string;
  violations?: string[];
  basis?: {
    specBasis: JurisdictionFact | null;
    docs: string[];
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

export interface ClosingCase {
  schema: string;
  id: string;
  recordId: string;
  official: boolean;
  parties: ClosingParty[];
  events: ClosingEvent[];
}

export interface ClosingState {
  status: string;
  verdicts: string[];
  proposal: {
    disposition: string;
    violations: string[];
    basis: {
      specBasis: JurisdictionFact | null;
      docs: string[];
      [key: string]: unknown;
    };
    [key: string]: unknown;
  } | null;
  approval: {
    at: string;
    kind: string;
    by: string;
    role: string;
  } | null;
  [key: string]: unknown;
}

export interface LookupOperationDescriptor {
  capability: string;
  consent: string;
  endpoint: unknown;
  "data-categories": string[];
  "redirect-origins"?: unknown;
  [key: string]: unknown;
}

export interface LookupResult {
  item: string;
  label: string;
  lat: number | null;
  lon: number | null;
  owners: LookupOwner[];
  [key: string]: unknown;
}
