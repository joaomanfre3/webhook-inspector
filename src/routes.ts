import { Router, Request, Response } from "express";
import { addRequest, getRequests, getRequestById, clearRequests } from "./store.js";
import { getHtmlUi } from "./ui.js";

const router = Router();

// --- Webhook receiver ---
router.all("/hook", (req: Request, res: Response) => {
  if (!["POST", "PUT", "PATCH"].includes(req.method)) {
    res.status(405).json({ error: "Only POST, PUT, PATCH are accepted" });
    return;
  }

  const stored = addRequest({
    method: req.method,
    path: req.originalUrl,
    headers: req.headers as Record<string, string | string[] | undefined>,
    body: req.body,
    contentType: req.headers["content-type"],
  });

  res.status(200).json({ ok: true, id: stored.id });
});

// Also accept /hook/* sub-paths
router.all("/hook/*", (req: Request, res: Response) => {
  if (!["POST", "PUT", "PATCH"].includes(req.method)) {
    res.status(405).json({ error: "Only POST, PUT, PATCH are accepted" });
    return;
  }

  const stored = addRequest({
    method: req.method,
    path: req.originalUrl,
    headers: req.headers as Record<string, string | string[] | undefined>,
    body: req.body,
    contentType: req.headers["content-type"],
  });

  res.status(200).json({ ok: true, id: stored.id });
});

// --- API ---
router.get("/api/requests", (_req: Request, res: Response) => {
  res.json(getRequests());
});

router.delete("/api/requests", (_req: Request, res: Response) => {
  clearRequests();
  res.json({ ok: true });
});

router.post("/api/replay/:id", async (req: Request, res: Response) => {
  const stored = getRequestById(req.params.id);
  if (!stored) {
    res.status(404).json({ error: "Request not found" });
    return;
  }

  const targetUrl = req.body?.targetUrl;
  if (!targetUrl || typeof targetUrl !== "string") {
    res.status(400).json({ error: "targetUrl is required in request body" });
    return;
  }

  try {
    const headers: Record<string, string> = {};
    for (const [key, value] of Object.entries(stored.headers)) {
      if (
        value &&
        typeof value === "string" &&
        !["host", "content-length", "connection"].includes(key.toLowerCase())
      ) {
        headers[key] = value;
      }
    }

    const response = await fetch(targetUrl, {
      method: stored.method,
      headers,
      body: stored.body ? JSON.stringify(stored.body) : undefined,
    });

    const responseBody = await response.text();

    res.json({
      ok: true,
      status: response.status,
      statusText: response.statusText,
      body: responseBody,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ error: `Replay failed: ${message}` });
  }
});

// --- Web UI ---
router.get("/", (_req: Request, res: Response) => {
  res.type("html").send(getHtmlUi());
});

export default router;
