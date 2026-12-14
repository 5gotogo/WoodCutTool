import { resolve } from "node:path";

const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
async function api(path, method = "GET") {
  const { CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_API_TOKEN: token } = process.env;
  if (!account || !token) throw Error("Missing Cloudflare configuration");
  const response = await fetch("https://api.cloudflare.com/client/v4/accounts/" +
    encodeURIComponent(account) + "/pages/projects/woodcuttool" + path, {
    method, headers: { Authorization: "Bearer " + token }, redirect: "error",
    signal: AbortSignal.timeout(30000),
  });
  const data = await response.json();
  if (!response.ok || !data.success) throw Error(method + " failed: " + response.status);
  return data.result;
}

async function verify(origin) {
  if (!/^https:\/\/[a-z0-9-]+\.woodcuttool\.pages\.dev$/.test(origin)) throw Error("Unexpected deployment URL");
  for (const [path, status] of [["/", 200], ["/sitemap.xml", 200], ["/README.md", 404], ["/package.json", 404]]) {
    const response = await fetch(origin + path, { redirect: "manual", signal: AbortSignal.timeout(15000) });
    await response.body?.cancel();
    if (response.status !== status) throw Error("Target check failed for " + path);
  }
}

export async function rollback(current, target, apply = false, request = api, check = verify) {
  if (!uuid.test(current) || !uuid.test(target) || current === target) throw Error("Expected two distinct deployment UUIDs");
  const production = async () => (await request("")).canonical_deployment?.id;
  if (await production() !== current) throw Error("Unexpected production deployment");
  const path = "/deployments/" + target;
  const deployment = await request(path);
  const stage = deployment.latest_stage;
  if (deployment.id !== target || deployment.environment !== "production" ||
      stage?.name !== "deploy" || stage.status !== "success") throw Error("Ineligible target");
  await check(deployment.url);
  if (!apply) return "Dry run passed";
  if (await production() !== current) throw Error("Production changed during checks");
  await request(path + "/rollback", "POST");
  if (await production() !== target) throw Error("Rollback requested but not confirmed. Check Pages before retrying.");
  return "Rollback confirmed";
}

if (resolve(process.argv[1] || "") === import.meta.filename) {
  const [current, target, flag, ...extra] = process.argv.slice(2);
  if (extra.length || (flag && flag !== "--apply")) throw Error("Invalid arguments");
  console.log(await rollback(current, target, flag === "--apply"), current, target);
}
