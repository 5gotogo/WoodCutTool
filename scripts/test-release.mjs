import assert from "node:assert/strict";
import { rollback } from "./pages-rollback.mjs";

const current = "11111111-1111-1111-1111-111111111111";
const target = "22222222-2222-2222-2222-222222222222";
const deployment = { id: target, environment: "production", latest_stage: { name: "deploy", status: "success" } };
let live = current;
let writes = 0;
function request(path, method) {
  if (!path) return { canonical_deployment: { id: live } };
  if (path === "/deployments/" + target) return deployment;
  assert.equal(path, "/deployments/" + target + "/rollback");
  assert.equal(method, "POST");
  writes++;
  live = target;
}
const run = (apply, check = () => {}) => rollback(current, target, apply, request, check);
await run(false);
deployment.environment = "preview";
await assert.rejects(run(true), /Ineligible/);
deployment.environment = "production";
await assert.rejects(run(true, () => { throw Error("Unhealthy"); }), /Unhealthy/);
await assert.rejects(run(true, () => { live = target; }), /changed/);
await assert.rejects(run(true), /Unexpected/);
assert.equal(writes, 0);
live = current;
await run(true);
assert.equal(writes, 1);
assert.equal(live, target);
