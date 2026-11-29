import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { requireAdminApiKey } from "../src/middlewares/requireAdminApiKey.js";

const validKey = "a".repeat(64);
const originalAdminApiKey = process.env.ADMIN_API_KEY;

afterEach(() => {
  if (originalAdminApiKey === undefined) {
    delete process.env.ADMIN_API_KEY;
  } else {
    process.env.ADMIN_API_KEY = originalAdminApiKey;
  }
});

function createResponse() {
  return {
    statusCode: undefined,
    body: undefined,
    status(statusCode) {
      this.statusCode = statusCode;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

function createRequest(authorization = "") {
  return {
    get(header) {
      return header === "authorization" ? authorization : undefined;
    },
  };
}

test("fails closed when the admin key is missing or too short", () => {
  delete process.env.ADMIN_API_KEY;
  const response = createResponse();
  let nextCalled = false;

  requireAdminApiKey(createRequest(), response, () => {
    nextCalled = true;
  });

  assert.equal(response.statusCode, 503);
  assert.equal(nextCalled, false);

  process.env.ADMIN_API_KEY = "too-short";
  const shortKeyResponse = createResponse();
  requireAdminApiKey(createRequest(), shortKeyResponse, () => {
    nextCalled = true;
  });

  assert.equal(shortKeyResponse.statusCode, 503);
  assert.equal(nextCalled, false);
});

test("rejects missing and invalid bearer credentials", () => {
  process.env.ADMIN_API_KEY = validKey;

  for (const authorization of ["", "Bearer invalid"]) {
    const response = createResponse();
    let nextCalled = false;

    requireAdminApiKey(createRequest(authorization), response, () => {
      nextCalled = true;
    });

    assert.equal(response.statusCode, 401);
    assert.equal(nextCalled, false);
  }
});

test("accepts the configured bearer key", () => {
  process.env.ADMIN_API_KEY = validKey;
  const response = createResponse();
  let nextCalled = false;

  requireAdminApiKey(createRequest(`Bearer ${validKey}`), response, () => {
    nextCalled = true;
  });

  assert.equal(response.statusCode, undefined);
  assert.equal(nextCalled, true);
});
