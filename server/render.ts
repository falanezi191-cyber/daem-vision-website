import express, { type NextFunction, type Request, type Response } from "express";
import path from "node:path";
import assistantHandler from "../api/assistant";
import adminLoginHandler from "../api/admin/login";
import adminLogoutHandler from "../api/admin/logout";
import adminProductsHandler from "../api/admin/products";
import adminRequestsHandler from "../api/admin/requests";
import productsHandler from "../api/products";
import type { VRequest, VResponse } from "../api/_lib/security";
import { publicPlatformScript } from "./_core/publicConfig";

const app = express();
const port = Number.parseInt(process.env.PORT || "10000", 10);
const publicDir = path.join(process.cwd(), "dist/public");

app.disable("x-powered-by");
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

function dispatch(handler: (req: VRequest, res: VResponse) => unknown) {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(handler(req as unknown as VRequest, res as unknown as VResponse)).catch(next);
  };
}

// Keep the public platform configuration endpoint, which exposes only an explicit allowlist.
app.get("/api/platform/config.js", (_req, res) => {
  res.type("application/javascript").set("Cache-Control", "no-store").send(publicPlatformScript());
});

app.all("/api/products", dispatch(productsHandler));
app.all("/api/assistant", dispatch(assistantHandler));
app.all("/api/admin/login", dispatch(adminLoginHandler));
app.all("/api/admin/logout", dispatch(adminLogoutHandler));
app.all("/api/admin/products", dispatch(adminProductsHandler));
app.all("/api/admin/requests", dispatch(adminRequestsHandler));

// Unknown /api paths are never handed to the SPA fallback.
app.use("/api", (_req, res) => {
  res.status(404).json({ error: "API route not found" });
});

app.use(express.static(publicDir));
app.get("*", (_req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

app.use((error: unknown, req: Request, res: Response, _next: NextFunction) => {
  if (res.headersSent) return;
  const status = typeof (error as { status?: unknown })?.status === "number"
    ? (error as { status: number }).status
    : 500;
  if (req.path === "/api" || req.path.startsWith("/api/")) {
    res.status(status).json({ error: status === 400 ? "Invalid request" : "Internal server error" });
    return;
  }
  res.status(status).send("Internal server error");
});

app.listen(port, "0.0.0.0", () => {
  console.log(`DAEM VISION Render server listening on 0.0.0.0:${port}`);
});
