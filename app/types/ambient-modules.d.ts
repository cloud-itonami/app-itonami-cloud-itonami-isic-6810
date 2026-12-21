// Pure ambient module declarations (no top-level import/export) for plain JS runtime modules under app/.

declare module "*/vendor/kotoba-client-runtime.js" {
  export function clientRuntimeProblems(
    runtime: unknown,
    requestedCapabilities?: readonly string[],
    appOrigins?: readonly string[] | string,
  ): unknown[];
  export function clientRuntimeConnectSrc(
    runtime: unknown,
    requestedCapabilities?: readonly string[],
    additionalSources?: readonly string[],
    appOrigins?: readonly string[] | string,
  ): string;
  export function clientEndpointAllowsRequest(
    endpoint: unknown,
    input: string,
    method?: string,
  ): boolean;
  export function createClientConsentHost(options?: { document?: unknown }): unknown;
  export function clientDisclosureProblems(value: unknown): unknown[];
  export function createClientOperationBroker(options: {
    runtime?: unknown;
    requestedCapabilities?: readonly string[];
    approvedOperations?: readonly unknown[];
    hostSupportedOperations?: readonly unknown[];
    consentHost?: unknown;
    app?: unknown;
  }): { invoke(selector: unknown, payload: unknown, options?: unknown): Promise<unknown> };
  export function verifyClientArtifact(bytes: Uint8Array, declaration: unknown): Promise<{ verified: boolean; [key: string]: unknown }>;
  export function mountRestrictedClientApp(options: {
    artifact: unknown;
    container: unknown;
    broker: unknown;
  }): Promise<{ close(): void; [key: string]: unknown }>;
}

declare module "*/dist/kotoba-client-runtime.js" {
  export function clientRuntimeProblems(
    runtime: unknown,
    requestedCapabilities?: readonly string[],
    appOrigins?: readonly string[] | string,
  ): unknown[];
  export function clientRuntimeConnectSrc(
    runtime: unknown,
    requestedCapabilities?: readonly string[],
    additionalSources?: readonly string[],
    appOrigins?: readonly string[] | string,
  ): string;
  export function clientEndpointAllowsRequest(
    endpoint: unknown,
    input: string,
    method?: string,
  ): boolean;
  export function createClientConsentHost(options?: { document?: unknown }): unknown;
  export function clientDisclosureProblems(value: unknown): unknown[];
  export function createClientOperationBroker(options: {
    runtime?: unknown;
    requestedCapabilities?: readonly string[];
    approvedOperations?: readonly unknown[];
    hostSupportedOperations?: readonly unknown[];
    consentHost?: unknown;
    app?: unknown;
  }): { invoke(selector: unknown, payload: unknown, options?: unknown): Promise<unknown> };
  export function verifyClientArtifact(bytes: Uint8Array, declaration: unknown): Promise<{ verified: boolean; [key: string]: unknown }>;
  export function mountRestrictedClientApp(options: {
    artifact: unknown;
    container: unknown;
    broker: unknown;
  }): Promise<{ close(): void; [key: string]: unknown }>;
}

declare module "*/dist/lookup.js" {
  export interface LookupOperationDescriptor {
    capability: string;
    service: string;
    operation: string;
    consent: string;
    endpoint: unknown;
    "data-categories": string[];
    "redirect-origins"?: unknown;
    disclosure: {
      recipient: string;
      country: string;
      data: string[];
      note: string;
      withdrawal: string;
      "foreign-info-url": string;
      [key: string]: unknown;
    };
    [key: string]: unknown;
  }
  export interface LookupOwner {
    id: string;
    label: string;
    person: boolean;
  }
  export interface LookupResult {
    item: string;
    label: string;
    lat: number | null;
    lon: number | null;
    owners: LookupOwner[];
    [key: string]: unknown;
  }
  export function lookupOperation(descriptor: unknown): LookupOperationDescriptor;
  export function buildQuery(params: { lat: number; lon: number; radiusKm: number }): string;
  export function lookupUrl(op: LookupOperationDescriptor, query: string): string;
  export function parseResults(json: unknown): LookupResult[];
  export const RADII_KM: readonly number[];
  export function decimalsFor(radiusKm: number): number;
  export function roundCoordinate(v: number, lim: number, decimals?: number): number;
  export function createLookup(options: {
    descriptor: unknown;
    consentHost?: unknown;
    invoke?: (selector: unknown, payload: unknown, options?: unknown) => Promise<unknown>;
  }): {
    operation?: unknown;
    search(params: { lat: number; lon: number; radiusKm: number; signal?: AbortSignal }): Promise<{ results: LookupResult[]; retrievedAt: string }>;
  };
}

declare module "*/src/lookup.js" {
  export interface LookupOperationDescriptor {
    capability: string;
    service: string;
    operation: string;
    consent: string;
    endpoint: unknown;
    "data-categories": string[];
    "redirect-origins"?: unknown;
    disclosure: {
      recipient: string;
      country: string;
      data: string[];
      note: string;
      withdrawal: string;
      "foreign-info-url": string;
      [key: string]: unknown;
    };
    [key: string]: unknown;
  }
  export interface LookupOwner {
    id: string;
    label: string;
    person: boolean;
  }
  export interface LookupResult {
    item: string;
    label: string;
    lat: number | null;
    lon: number | null;
    owners: LookupOwner[];
    [key: string]: unknown;
  }
  export function lookupOperation(descriptor: unknown): LookupOperationDescriptor;
  export function buildQuery(params: { lat: number; lon: number; radiusKm: number }): string;
  export function lookupUrl(op: LookupOperationDescriptor, query: string): string;
  export function parseResults(json: unknown): LookupResult[];
  export const RADII_KM: readonly number[];
  export function decimalsFor(radiusKm: number): number;
  export function roundCoordinate(v: number, lim: number, decimals?: number): number;
  export function createLookup(options: {
    descriptor: unknown;
    consentHost?: unknown;
    invoke?: (selector: unknown, payload: unknown, options?: unknown) => Promise<unknown>;
  }): {
    operation?: unknown;
    search(params: { lat: number; lon: number; radiusKm: number; signal?: AbortSignal }): Promise<{ results: LookupResult[]; retrievedAt: string }>;
  };
}

declare module "*/src/records.js" {
  import type { JurisdictionCatalog, RegistryRecord } from "./modules.d.ts";
  export function piiFindings(value: unknown, path?: string, out?: string[]): string[];
  export function nextRecordId(records: ReadonlyArray<{ id: string }>, jurisdiction: string): string;
  export function createRecord(
    records: ReadonlyArray<RegistryRecord>,
    input: Record<string, unknown>,
    options?: { catalog?: JurisdictionCatalog; now?: string },
  ): { record?: RegistryRecord; problems?: string[] };
  export function amendRecord(
    record: RegistryRecord,
    input: Record<string, unknown>,
    options?: { catalog?: JurisdictionCatalog; now?: string },
  ): { record?: RegistryRecord; problems?: string[]; unchanged?: boolean };
  export function recordProblems(record: RegistryRecord): string[];
  export function checklist(
    record: RegistryRecord,
    catalog: JurisdictionCatalog,
  ): { covered: boolean; items: Array<{ doc: string; held: boolean }> };
}

declare module "*/src/closing.js" {
  import type {
    ClosingCase,
    ClosingParty,
    ClosingState,
    JurisdictionCatalog,
    RegistryRecord,
  } from "./modules.d.ts";
  export const RULES: Readonly<Record<string, string>>;
  export function openCase(
    cases: ReadonlyArray<ClosingCase>,
    record: RegistryRecord,
    input: { parties: ClosingParty[] },
    options?: { now?: string },
  ): { case?: ClosingCase; problems?: string[] };
  export function caseState(c: ClosingCase): ClosingState;
  export function recordScreening(
    c: ClosingCase,
    party: number,
    verdict: string,
    options?: { now?: string },
  ): { case?: ClosingCase; problems?: string[] };
  export function violations(
    c: ClosingCase,
    record: RegistryRecord,
    catalog: JurisdictionCatalog,
    cases?: ReadonlyArray<ClosingCase>,
  ): string[];
  export function propose(
    c: ClosingCase,
    record: RegistryRecord,
    catalog: JurisdictionCatalog,
    cases?: ReadonlyArray<ClosingCase>,
    options?: { now?: string },
  ): { case?: ClosingCase; problems?: string[] };
  export function approve(
    c: ClosingCase,
    record: RegistryRecord,
    catalog: JurisdictionCatalog,
    cases: ReadonlyArray<ClosingCase>,
    input: { by: string; role: string },
    options?: { now?: string },
  ): { case?: ClosingCase; problems?: string[] };
  export function decline(
    c: ClosingCase,
    input: { by: string; reason: string },
    options?: { now?: string },
  ): { case?: ClosingCase; problems?: string[] };
  export function markClosed(
    c: ClosingCase,
    input: { by: string; reference?: string },
    options?: { now?: string },
  ): { case?: ClosingCase; problems?: string[] };
  export function withdraw(
    c: ClosingCase,
    options?: { now?: string },
  ): { case?: ClosingCase; problems?: string[] };
  export function caseProblems(c: ClosingCase): string[];
}

declare module "*/src/store.js" {
  export function piiFindings(value: unknown, path?: string, out?: string[]): string[];
  export function openStore(indexedDB?: unknown): {
    get(key: string): Promise<unknown>;
    set(key: string, value: unknown): Promise<boolean>;
    del?(key: string): Promise<void>;
  };
}

declare module "*/src/guest-form.js" {
  export function bindForm(form: unknown, handler: (values: Record<string, unknown>, form: unknown) => void): () => void;
  export function formValues(form: unknown): Record<string, unknown>;
  export function isSingleLineInput(el: unknown): boolean;
}

declare module "*/dist/host-data.js" {
  export interface HostData {
    descriptor: unknown;
    artifact: { revision: string; sha256: string; "max-bytes": number };
    guest: string;
    foreignInfo: string;
    [key: string]: unknown;
  }
  const host: HostData;
  export default host;
}
