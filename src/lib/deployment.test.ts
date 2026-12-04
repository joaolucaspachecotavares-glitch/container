import { describe, expect, it } from "vitest";
import { isLocalDatabaseHost, isReadOnlyDeployment, writesAllowed } from "./deployment";

const NEON = "postgres://u:p@ep-abc-pooler.sa-east-1.aws.neon.tech/db?sslmode=require";
const LOCAL = "postgres://postgres:dev@localhost:54329/boxliving";

describe("writesAllowed", () => {
  it("allows writes on Vercel production, whatever the host", () => {
    expect(writesAllowed({ VERCEL_ENV: "production" }, ["ep-abc-pooler.sa-east-1.aws.neon.tech"])).toBe(true);
  });

  it("allows writes to a local database in any other environment", () => {
    expect(writesAllowed({}, ["localhost"])).toBe(true);
    expect(writesAllowed({ VERCEL_ENV: "development" }, ["127.0.0.1"])).toBe(true);
  });

  it("refuses writes to a remote database outside production", () => {
    const remote = ["ep-abc-pooler.sa-east-1.aws.neon.tech"];
    expect(writesAllowed({ VERCEL_ENV: "preview" }, remote)).toBe(false);
    expect(writesAllowed({ VERCEL_ENV: "development" }, remote)).toBe(false);
    expect(writesAllowed({}, remote)).toBe(false);
  });

  it("refuses when any host is remote or there is no host", () => {
    expect(writesAllowed({}, ["localhost", "db.example.com"])).toBe(false);
    expect(writesAllowed({}, [])).toBe(false);
  });

  it("treats a local preview database as writable (only the remote one is shared)", () => {
    expect(writesAllowed({ VERCEL_ENV: "preview" }, ["localhost"])).toBe(true);
  });
});

describe("isLocalDatabaseHost", () => {
  it("knows localhost and 127.0.0.1 only", () => {
    expect(isLocalDatabaseHost("localhost")).toBe(true);
    expect(isLocalDatabaseHost("127.0.0.1")).toBe(true);
    expect(isLocalDatabaseHost("localhost.evil.com")).toBe(false);
    expect(isLocalDatabaseHost("db.neon.tech")).toBe(false);
  });
});

describe("isReadOnlyDeployment", () => {
  it("is read-only on previews and on local runs pointed at a remote database", () => {
    expect(isReadOnlyDeployment({ VERCEL_ENV: "preview", POSTGRES_URL: NEON })).toBe(true);
    expect(isReadOnlyDeployment({ VERCEL_ENV: "development", POSTGRES_URL: NEON })).toBe(true);
    expect(isReadOnlyDeployment({ POSTGRES_URL: NEON })).toBe(true);
  });

  it("writes on production and against the local Docker database", () => {
    expect(isReadOnlyDeployment({ VERCEL_ENV: "production", POSTGRES_URL: NEON })).toBe(false);
    expect(isReadOnlyDeployment({ POSTGRES_URL: LOCAL })).toBe(false);
  });

  it("finds the URL under the integration's prefixed name too", () => {
    expect(isReadOnlyDeployment({ boxliving_POSTGRES_URL: LOCAL })).toBe(false);
    expect(isReadOnlyDeployment({ boxliving_POSTGRES_URL: NEON })).toBe(true);
  });
});
