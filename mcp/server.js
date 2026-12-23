#!/usr/bin/env node
/**
 * Standalone Standard MCP Server for House Control AI 3D Floor Plan Modeling.
 *
 * Security defaults (Section 13):
 *  - Default transport is `stdio` (zero open network ports).
 *  - Optional Streamable HTTP mode (`--http`) binds ONLY to `127.0.0.1` by default
 *    and REQUIRES `HOUSE_CONTROL_MCP_TOKEN` Bearer authentication.
 *  - Never executes arbitrary shell commands, arbitrary file I/O, or unapproved HA services.
 *
 * Usage:
 *   node mcp/server.js                                     # stdio mode (Claude Desktop, Cursor, Claude Code)
 *   HOUSE_CONTROL_MCP_TOKEN=secret node mcp/server.js --http --port 3141
 */

import { createServer } from 'node:http';
import { timingSafeEqual } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { FloorPlanStore } from './store.js';
import { HomeAssistantClient } from './ha-client.js';
import { createHouseControlMcpServer } from './tools.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DEFAULT_DATA_DIR = resolve(__dirname, '..', '.house-control-data');

function parseArgs(argv) {
  const args = {
    mode: 'stdio',
    host: '127.0.0.1',
    port: Number(process.env.HOUSE_CONTROL_MCP_PORT || 3141),
    dataDir: process.env.HOUSE_CONTROL_DATA_DIR || DEFAULT_DATA_DIR,
  };
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === '--http') args.mode = 'http';
    else if (argv[i] === '--port' && argv[i + 1]) args.port = Number(argv[++i]);
    else if (argv[i] === '--host' && argv[i + 1]) args.host = argv[++i];
    else if (argv[i] === '--data-dir' && argv[i + 1]) args.dataDir = resolve(argv[++i]);
  }
  return args;
}

function tokenMatches(provided, expected) {
  if (!provided || !expected) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function startServer(argv = process.argv) {
  const args = parseArgs(argv);
  const store = new FloorPlanStore(args.dataDir);
  const haClient = new HomeAssistantClient();

  if (args.mode === 'stdio') {
    const server = createHouseControlMcpServer({ store, haClient });
    const transport = new StdioServerTransport();
    await server.connect(transport);
    return { mode: 'stdio', server, store };
  }

  // Localhost-only authenticated Streamable HTTP mode
  const expectedToken = process.env.HOUSE_CONTROL_MCP_TOKEN;
  if (!expectedToken || expectedToken.length < 12) {
    console.error('Refusing to start HTTP MCP server without HOUSE_CONTROL_MCP_TOKEN (>= 12 chars).');
    process.exit(1);
  }
  if (!['127.0.0.1', 'localhost', '::1'].includes(args.host) && process.env.HOUSE_CONTROL_ALLOW_REMOTE !== '1') {
    console.error(`Refusing to bind non-loopback host "${args.host}" without HOUSE_CONTROL_ALLOW_REMOTE=1.`);
    process.exit(1);
  }

  const httpServer = createServer(async (req, res) => {
    if (req.url === '/health' && req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, service: 'ha-house-control-mcp' }));
      return;
    }

    if (req.url !== '/mcp') {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Not found. Use /mcp' }));
      return;
    }

    const auth = req.headers.authorization || '';
    const bearer = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
    if (!tokenMatches(bearer, expectedToken)) {
      res.writeHead(401, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Unauthorized: valid Bearer token required.' }));
      return;
    }

    // Read JSON body with strict 2 MiB cap
    let bodyText = '';
    let bytes = 0;
    for await (const chunk of req) {
      bytes += chunk.length;
      if (bytes > 2 * 1024 * 1024) {
        res.writeHead(413, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Payload too large' }));
        return;
      }
      bodyText += chunk.toString('utf8');
    }

    let parsedBody;
    try {
      parsedBody = bodyText ? JSON.parse(bodyText) : undefined;
    } catch {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Invalid JSON body' }));
      return;
    }

    const server = createHouseControlMcpServer({ store, haClient });
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
    res.on('close', () => {
      transport.close().catch(() => {});
      server.close().catch(() => {});
    });
    await server.connect(transport);
    await transport.handleRequest(req, res, parsedBody);
  });

  await new Promise((resolveListen) => httpServer.listen(args.port, args.host, resolveListen));
  console.error(`House Control MCP HTTP server listening on http://${args.host}:${args.port}/mcp`);
  return { mode: 'http', httpServer, store };
}

const isMain = process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (isMain) {
  startServer().catch((err) => {
    console.error('Fatal MCP server error:', err);
    process.exit(1);
  });
}
