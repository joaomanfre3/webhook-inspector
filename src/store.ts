export interface StoredRequest {
  id: string;
  method: string;
  path: string;
  headers: Record<string, string | string[] | undefined>;
  body: unknown;
  timestamp: string;
  contentType: string | undefined;
}

let requests: StoredRequest[] = [];
let maxRequests = 100;
let idCounter = 0;

export function setMaxRequests(max: number): void {
  maxRequests = max;
}

export function addRequest(req: Omit<StoredRequest, "id" | "timestamp">): StoredRequest {
  const stored: StoredRequest = {
    ...req,
    id: String(++idCounter),
    timestamp: new Date().toISOString(),
  };

  requests.unshift(stored);

  if (requests.length > maxRequests) {
    requests = requests.slice(0, maxRequests);
  }

  return stored;
}

export function getRequests(): StoredRequest[] {
  return requests;
}

export function getRequestById(id: string): StoredRequest | undefined {
  return requests.find((r) => r.id === id);
}

export function clearRequests(): void {
  requests = [];
  idCounter = 0;
}
