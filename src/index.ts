#!/usr/bin/env node

import express from "express";
import cors from "cors";
import { Command } from "commander";
import { setMaxRequests } from "./store.js";
import routes from "./routes.js";

const program = new Command();

program
  .name("webhook-inspector")
  .description("Local webhook debugger with real-time web UI")
  .version("1.0.0")
  .option("-p, --port <number>", "Port to listen on", "9876")
  .option("-m, --max <number>", "Max requests to store", "100")
  .action((opts) => {
    const port = parseInt(opts.port, 10);
    const max = parseInt(opts.max, 10);

    if (isNaN(port) || port < 1 || port > 65535) {
      console.error("Invalid port number");
      process.exit(1);
    }

    if (isNaN(max) || max < 1) {
      console.error("Invalid max requests number");
      process.exit(1);
    }

    setMaxRequests(max);

    const app = express();

    app.use(cors());
    app.use(express.json({ limit: "10mb" }));
    app.use(express.urlencoded({ extended: true, limit: "10mb" }));
    app.use(express.text({ type: "text/*", limit: "10mb" }));
    app.use(express.raw({ type: "application/octet-stream", limit: "10mb" }));

    app.use(routes);

    app.listen(port, () => {
      console.log("");
      console.log(`  Webhook Inspector running!`);
      console.log("");
      console.log(`  UI:      http://localhost:${port}`);
      console.log(`  Webhook: http://localhost:${port}/hook`);
      console.log(`  API:     http://localhost:${port}/api/requests`);
      console.log("");
      console.log(`  Storing up to ${max} requests in memory.`);
      console.log(`  Press Ctrl+C to stop.`);
      console.log("");
    });
  });

program.parse();
