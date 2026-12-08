import type { VRequest, VResponse } from "./_lib/security";
import { loadCatalog } from "./_lib/catalog";
import { methodNotAllowed } from "./_lib/security";

export default async function handler(req: VRequest, res: VResponse) {
  if (req.method !== "GET") return methodNotAllowed(res, "GET");
  const catalog = await loadCatalog();
  res.setHeader("Cache-Control", "public, s-maxage=30, stale-while-revalidate=120");
  res.setHeader("X-Content-Type-Options", "nosniff");
  return res.status(200).json(catalog);
}
