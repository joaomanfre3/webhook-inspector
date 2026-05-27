# Webhook Inspector

> Local webhook debugger with real-time web UI — receive, inspect, and replay HTTP requests.

[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)](https://expressjs.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

<!-- ![Webhook Inspector UI](docs/screenshot.gif) -->

A lightweight, zero-config local server that captures any webhook POST/PUT/PATCH request, stores it in memory, and provides a beautiful dark-themed web UI to inspect payloads in real time. Think of it as a mini RequestBin you run on your machine.

## Quick Start

```bash
# 1. Install and run
npx webhook-inspector

# 2. Send a test webhook (in another terminal)
curl -X POST http://localhost:9876/hook \
  -H "Content-Type: application/json" \
  -d '{"event": "order.created", "data": {"id": 42, "total": 99.90}}'

# 3. Open the UI
open http://localhost:9876
```

That's it. Three steps.

## CLI Options

```
webhook-inspector [options]

Options:
  -p, --port <number>  Port to listen on (default: 9876)
  -m, --max <number>   Max requests to store (default: 100)
  -V, --version        Output the version number
  -h, --help           Display help
```

## API Reference

| Method   | Endpoint              | Description                        |
|----------|-----------------------|------------------------------------|
| `POST`   | `/hook`               | Receive a webhook                  |
| `PUT`    | `/hook`               | Receive a webhook                  |
| `PATCH`  | `/hook`               | Receive a webhook                  |
| `POST`   | `/hook/*`             | Receive a webhook (any sub-path)   |
| `GET`    | `/api/requests`       | List all stored requests as JSON   |
| `DELETE` | `/api/requests`       | Clear all stored requests          |
| `POST`   | `/api/replay/:id`     | Replay a stored request            |
| `GET`    | `/`                   | Web UI                             |

### Replay a request

```bash
curl -X POST http://localhost:9876/api/replay/1 \
  -H "Content-Type: application/json" \
  -d '{"targetUrl": "https://example.com/my-endpoint"}'
```

## Features

- **Dark themed UI** — easy on the eyes, built for developers
- **Real-time updates** — auto-refreshes every 2 seconds
- **Syntax-highlighted JSON** — color-coded body inspection
- **Request replay** — re-send any captured request to a target URL
- **Copy to clipboard** — one-click payload copy
- **Mobile responsive** — works on any screen size
- **Zero config** — just run it, no setup required
- **In-memory storage** — no database, no persistence, no cleanup

## Development

```bash
# Clone the repo
git clone https://github.com/your-user/webhook-inspector.git
cd webhook-inspector

# Install dependencies
npm install

# Run in development mode
npm run dev

# Build for production
npm run build
npm start
```

## License

MIT

---

Built with Express, TypeScript, and a healthy dislike for debugging webhooks blindly.
