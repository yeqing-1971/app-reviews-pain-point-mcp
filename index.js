#!/usr/bin/env node
/**
 * Unified Apple App Store & Google Play Reviews + Pain-Point Analyzer — MCP Server
 *
 * Exposes analyze_app_reviews over JSON-RPC 2.0 stdio, powered by the live Apify Store Actor:
 * https://apify.com/xbxbxb/app-reviews-pain-point-analyzer
 */

import readline from 'node:readline';

const ACTOR_SLUG = 'xbxbxb~app-reviews-pain-point-analyzer';
const SERVER_INFO = { name: 'app-reviews-pain-point-mcp', version: '1.0.0' };

const TOOLS = [
  {
    name: 'analyze_app_reviews',
    description:
      'Scrape Apple App Store (iOS) and/or Google Play (Android) reviews for one or more apps, automatically cluster reviews into 11 pain-point categories (crashes, billing, paywall, sync, performance, UI, login, etc.), extract feature requests, flag churn signals, and return structured app intelligence reports.',
    inputSchema: {
      type: 'object',
      properties: {
        appStoreIds: {
          type: 'array',
          items: { type: 'string' },
          description: 'Apple App Store numeric IDs or URLs (e.g. ["1232780281"] for Notion)',
        },
        googlePlayIds: {
          type: 'array',
          items: { type: 'string' },
          description: 'Google Play package IDs or URLs (e.g. ["notion.id"])',
        },
        country: {
          type: 'string',
          default: 'us',
          description: 'Two-letter storefront country code (default: "us")',
        },
        maxReviewsPerApp: {
          type: 'integer',
          minimum: 10,
          maximum: 5000,
          default: 100,
          description: 'Maximum reviews to extract per app/store',
        },
      },
    },
  },
];

async function analyzeAppReviews(args) {
  const token = process.env.APIFY_TOKEN;
  if (!token) {
    throw new Error(
      'Missing APIFY_TOKEN environment variable. Get a free token at https://console.apify.com/settings/integrations and run Actor https://apify.com/xbxbxb/app-reviews-pain-point-analyzer'
    );
  }
  const appStoreIds = Array.isArray(args.appStoreIds) ? args.appStoreIds : [];
  const googlePlayIds = Array.isArray(args.googlePlayIds) ? args.googlePlayIds : [];
  if (appStoreIds.length === 0 && googlePlayIds.length === 0) {
    throw new Error('Provide at least one ID in appStoreIds or googlePlayIds.');
  }

  const payload = {
    apps: [...appStoreIds, ...googlePlayIds],
    country: args.country || 'us',
    maxReviewsPerApp: args.maxReviewsPerApp ?? 100,
    includeIntelligenceReport: true,
  };

  const endpoint = 'https://api.apify.com/v2/acts/' + ACTOR_SLUG + '/run-sync-get-dataset-items?token=' + encodeURIComponent(token) + '&memory=512';
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error('Apify API error (' + res.status + '): ' + errText.slice(0, 400));
  }
  return await res.json();
}

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + '\n');
}

async function handleRequest(req) {
  const { id, method, params } = req;
  if (method === 'initialize') {
    return send({
      jsonrpc: '2.0',
      id,
      result: { protocolVersion: '2024-11-05', capabilities: { tools: {} }, serverInfo: SERVER_INFO },
    });
  }
  if (method === 'notifications/initialized') return;
  if (method === 'tools/list') {
    return send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
  }
  if (method === 'tools/call') {
    if (params?.name !== 'analyze_app_reviews') {
      return send({
        jsonrpc: '2.0',
        id,
        result: { isError: true, content: [{ type: 'text', text: 'Unknown tool: ' + params?.name }] },
      });
    }
    try {
      const data = await analyzeAppReviews(params?.arguments || {});
      return send({
        jsonrpc: '2.0',
        id,
        result: { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] },
      });
    } catch (err) {
      return send({
        jsonrpc: '2.0',
        id,
        result: { isError: true, content: [{ type: 'text', text: String(err?.message || err) }] },
      });
    }
  }
  if (id !== undefined) {
    send({ jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found: ' + method } });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    handleRequest(JSON.parse(trimmed));
  } catch (err) {
    send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error: ' + err.message } });
  }
});
