import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { describe, test } from "node:test";
import { createClient } from "@osdk/client";
import {
  computeSdkTreeSha256,
  listSdkTreeFiles,
  ONTOLOGY_API_NAME,
  ONTOLOGY_RID,
  sha256Hex,
  type SdkManifest,
} from "./generate-sdk.mts";
import {
  $Actions,
  $Objects,
  $ontologyRid,
  BlueprintRecord,
  createBlueprintRecord,
} from "./sdk/dist/index.js";

const osdkDir = import.meta.dirname;
const sdkDir = join(osdkDir, "sdk");

interface RecordedRequest {
  method: string;
  pathname: string;
  body?: Record<string, unknown>;
}

interface MockFoundryState {
  requests: RecordedRequest[];
  blueprints: Map<string, Record<string, unknown>>;
  fetchImpl: typeof fetch;
}

function createInProcessFoundryV2(ontologyJson: {
  ontology: {
    objectTypes: Record<string, unknown>;
    actionTypes: Record<
      string,
      {
        actionType: {
          metadata: {
            apiName: string;
            rid?: string;
            displayMetadata?: { displayName?: string };
            parameters: Record<
              string,
              { type: { type: string }; displayMetadata?: { displayName?: string } }
            >;
          };
        };
      }
    >;
  };
}): MockFoundryState {
  const requests: RecordedRequest[] = [];
  const blueprints = new Map<string, Record<string, unknown>>();

  const json = (data: unknown, status = 200): Response =>
    new Response(JSON.stringify(data), {
      status,
      headers: { "content-type": "application/json" },
    });

  const fetchImpl: typeof fetch = async (input, init) => {
    const reqUrl = input instanceof Request ? input.url : String(input);
    const parsed = new URL(reqUrl);
    const pathname = parsed.pathname;
    const method = (input instanceof Request ? input.method : init?.method ?? "GET").toUpperCase();

    let rawBody = "";
    if (input instanceof Request) {
      rawBody = await input.clone().text();
    } else if (typeof init?.body === "string") {
      rawBody = init.body;
    }
    const body = rawBody ? (JSON.parse(rawBody) as Record<string, unknown>) : undefined;
    requests.push({ method, pathname, body });

    if (method === "GET" && pathname === "/api/v2/ontologies") {
      return json({
        data: [
          {
            apiName: ONTOLOGY_API_NAME,
            rid: ONTOLOGY_RID,
            displayName: "ISIC-6810 Realty Registry Ontology",
          },
        ],
      });
    }

    if (
      method === "GET" &&
      pathname === `/api/v2/ontologies/${ONTOLOGY_RID}/objectTypes/BlueprintRecord/fullMetadata`
    ) {
      return json({
        objectType: {
          apiName: "BlueprintRecord",
          displayName: "Blueprint Record",
          pluralDisplayName: "Blueprint Records",
          primaryKey: "recordId",
          titleProperty: "title",
          status: "ACTIVE",
          icon: { type: "blueprint", name: "document", color: "#2D72D2" },
          rid: "ri.ontology.main.object-type.blueprint-record",
          properties: {
            recordId: { dataType: { type: "string" }, displayName: "Record Id" },
            artifactId: { dataType: { type: "string" }, displayName: "Artifact Id" },
            title: { dataType: { type: "string" }, displayName: "Title" },
            itonamiBlueprintId: { dataType: { type: "string" }, displayName: "Blueprint Id" },
            itonamiBlueprintName: { dataType: { type: "string" }, displayName: "Blueprint Name" },
            itonamiBlueprintIsicRev5: { dataType: { type: "string" }, displayName: "ISIC Rev.5" },
            itonamiBlueprintDomain: { dataType: { type: "string" }, displayName: "Domain" },
            itonamiBlueprintLicense: { dataType: { type: "string" }, displayName: "License" },
            itonamiBlueprintSocialImpact: {
              dataType: { type: "string" },
              displayName: "Social Impact",
            },
            itonamiBlueprintGovernor: { dataType: { type: "string" }, displayName: "Governor" },
            itonamiBlueprintRequiredTechnologies: {
              dataType: { type: "string" },
              displayName: "Required Technologies",
            },
            itonamiBlueprintOptionalTechnologies: {
              dataType: { type: "string" },
              displayName: "Optional Technologies",
            },
            itonamiBlueprintStatus: { dataType: { type: "string" }, displayName: "Status" },
            itonamiBlueprintRobotics: { dataType: { type: "boolean" }, displayName: "Robotics" },
            itonamiBlueprintMaturity: { dataType: { type: "string" }, displayName: "Maturity" },
          },
        },
        linkTypes: [],
        implementsInterfaces: [],
        implementsInterfaces2: {},
        sharedPropertyTypeMapping: {},
      });
    }

    if (method === "GET" && pathname.includes("/actionTypes/")) {
      const actionApiName = pathname.split("/actionTypes/")[1] ?? "";
      const entry = Object.values(ontologyJson.ontology.actionTypes).find(
        (a) => a.actionType.metadata.apiName === actionApiName,
      );
      const parameters = Object.fromEntries(
        Object.entries(entry?.actionType.metadata.parameters ?? {}).map(([k, v]) => [
          k,
          { dataType: { type: v.type.type }, required: false },
        ]),
      );
      return json({
        apiName: actionApiName,
        description: "",
        displayName: entry?.actionType.metadata.displayMetadata?.displayName ?? actionApiName,
        status: "ACTIVE",
        parameters,
        rid: entry?.actionType.metadata.rid ?? `ri.action.${actionApiName}`,
        operations: [],
      });
    }

    if (
      method === "POST" &&
      pathname === `/api/v2/ontologies/${ONTOLOGY_RID}/actions/create-blueprint-record/apply`
    ) {
      const options = (body?.options ?? {}) as { mode?: string; returnEdits?: string };
      const params = (body?.parameters ?? {}) as Record<string, unknown>;
      const recordId = typeof params.recordId === "string" ? params.recordId.trim() : "";
      const mode = options.mode ?? "VALIDATE_AND_EXECUTE";

      if (!recordId) {
        return json({
          validation: {
            result: "INVALID",
            submissionCriteria: [
              {
                configuredFailureMessage: "recordId is required for BlueprintRecord creation",
                result: "INVALID",
              },
            ],
            parameters: {
              recordId: {
                result: "INVALID",
                evaluatedConstraints: [],
                required: true,
              },
            },
          },
        });
      }

      if (mode === "VALIDATE_ONLY") {
        return json({
          validation: {
            result: "VALID",
            submissionCriteria: [],
            parameters: {},
          },
        });
      }

      blueprints.set(recordId, {
        __apiName: "BlueprintRecord",
        __primaryKey: recordId,
        __title: String(params.title ?? recordId),
        ...params,
      });

      return json({
        validation: {
          result: "VALID",
          submissionCriteria: [],
          parameters: {},
        },
        edits: {
          type: "edits",
          edits: [
            {
              type: "addObject",
              primaryKey: recordId,
              objectType: "BlueprintRecord",
            },
          ],
          addedObjectCount: 1,
          modifiedObjectsCount: 0,
          deletedObjectsCount: 0,
          addedLinksCount: 0,
          deletedLinksCount: 0,
        },
      });
    }

    if (
      method === "POST" &&
      pathname === `/api/v2/ontologies/${ONTOLOGY_RID}/objectSets/loadObjects`
    ) {
      const rows = [...blueprints.values()];
      return json({
        data: rows,
        nextPageToken: undefined,
        totalCount: String(rows.length),
      });
    }

    return json({ errorCode: "NOT_FOUND", errorName: "UnhandledMockRoute", pathname }, 404);
  };

  return { requests, blueprints, fetchImpl };
}

describe("Palantir Foundry OSDK conformance (ISIC-6810)", () => {
  test("sdk-manifest.json matches exact ontology.json SHA-256 and sdkTreeSha256", async () => {
    const rawOntology = await readFile(join(osdkDir, "ontology.json"), "utf8");
    const manifest = JSON.parse(
      await readFile(join(osdkDir, "sdk-manifest.json"), "utf8"),
    ) as SdkManifest;
    const sdkFiles = await listSdkTreeFiles(sdkDir);

    assert.equal(manifest.ontologyRid, ONTOLOGY_RID);
    assert.equal(manifest.ontologyApiName, ONTOLOGY_API_NAME);
    assert.equal(manifest.ontologySha256, sha256Hex(rawOntology));
    assert.equal(manifest.sdkTreeSha256, computeSdkTreeSha256(sdkFiles));
    assert.equal(manifest.fileCount, sdkFiles.length);
    assert.equal(manifest.files.length, sdkFiles.length);

    for (let i = 0; i < sdkFiles.length; i++) {
      assert.equal(manifest.files[i].path, `sdk/${sdkFiles[i].path}`);
      assert.equal(manifest.files[i].sha256, sha256Hex(sdkFiles[i].bytes));
    }
  });

  test("generated SDK exports every object type and action type declared in ontology.json", async () => {
    const parsed = JSON.parse(await readFile(join(osdkDir, "ontology.json"), "utf8")) as {
      ontology: {
        objectTypes: Record<string, unknown>;
        actionTypes: Record<string, unknown>;
      };
    };

    assert.equal($ontologyRid, ONTOLOGY_RID);
    assert.equal(Object.keys($Objects).length, Object.keys(parsed.ontology.objectTypes).length);
    assert.equal(Object.keys($Actions).length, Object.keys(parsed.ontology.actionTypes).length);
    assert.equal(BlueprintRecord.apiName, "BlueprintRecord");
    assert.equal(createBlueprintRecord.unsanitizedApiName, "create-blueprint-record");
  });

  test("typed @osdk/client executes VALIDATE_ONLY -> VALIDATE_AND_EXECUTE flow and reads back objects", async () => {
    const parsedOntology = JSON.parse(
      await readFile(join(osdkDir, "ontology.json"), "utf8"),
    ) as Parameters<typeof createInProcessFoundryV2>[0];
    const mock = createInProcessFoundryV2(parsedOntology);

    const client = createClient(
      "http://127.0.0.1:18889",
      ONTOLOGY_RID,
      async () => "synthetic-test-token",
      undefined,
      mock.fetchImpl,
    );

    const payload: createBlueprintRecord.Params = {
      recordId: "blueprint:isic-6810:cycle39",
      artifactId: "artifact:blueprint.edn",
      title: "ISIC 6810 Real Estate Activities",
      itonamiBlueprintId: "app-itonami-cloud-itonami-isic-6810",
      itonamiBlueprintName: "Real Estate Registry",
      itonamiBlueprintIsicRev5: "6810",
      itonamiBlueprintDomain: "real-estate",
      itonamiBlueprintRobotics: false,
      itonamiBlueprintStatus: "active",
    };

    // 1. Negative control: VALIDATE_ONLY rejects missing recordId and creates zero objects.
    const invalidRes = await client(createBlueprintRecord).applyAction(
      { ...payload, recordId: "" },
      { $validateOnly: true },
    );
    assert.equal(invalidRes.result, "INVALID");
    assert.equal(mock.blueprints.size, 0);

    // 2. Dry-run VALIDATE_ONLY succeeds without mutating state.
    const validateRes = await client(createBlueprintRecord).applyAction(payload, {
      $validateOnly: true,
    });
    assert.equal(validateRes.result, "VALID");
    assert.equal(mock.blueprints.size, 0);

    // 3. Execute VALIDATE_AND_EXECUTE with $returnEdits: true.
    const executeRes = await client(createBlueprintRecord).applyAction(payload, {
      $returnEdits: true,
    });
    assert.equal(executeRes.type, "edits");
    assert.equal(executeRes.addedObjects.length, 1);
    assert.equal(executeRes.addedObjects[0].objectType, "BlueprintRecord");
    assert.equal(executeRes.addedObjects[0].primaryKey, payload.recordId);
    assert.equal(mock.blueprints.size, 1);

    // Confirm exact wire sequence: VALIDATE_ONLY (invalid) -> VALIDATE_ONLY (valid) -> VALIDATE_AND_EXECUTE.
    const applyRequests = mock.requests.filter((r) =>
      r.pathname.endsWith("/actions/create-blueprint-record/apply"),
    );
    assert.deepEqual(
      applyRequests.map((r) => (r.body?.options as { mode?: string } | undefined)?.mode),
      ["VALIDATE_ONLY", "VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"],
    );

    // 4. Typed object set read-back via @osdk/client.
    const page = await client(BlueprintRecord).fetchPage();
    assert.equal(page.data.length, 1);
    assert.equal(page.data[0].$primaryKey, payload.recordId);
    assert.equal(page.data[0].itonamiBlueprintIsicRev5, "6810");
    assert.equal(page.data[0].itonamiBlueprintRobotics, false);
  });
});
