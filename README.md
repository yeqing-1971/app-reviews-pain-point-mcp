# App Store & Google Play Reviews Scraper + Pain-Point Analyzer (MCP Server)

[![Apify Store](https://img.shields.io/badge/Apify_Store-Live_Actor-00C26B?style=flat-square)](https://apify.com/xbxbxb/app-reviews-pain-point-analyzer)
[![MCP Ready](https://img.shields.io/badge/MCP-Claude_%7C_Cursor_%7C_n8n-6366F1?style=flat-square)](https://modelcontextprotocol.io)
[![Zero Dependencies](https://img.shields.io/badge/Node.js-Zero_Dependencies-38BDF8?style=flat-square)](#quick-start)

A zero-dependency **Model Context Protocol (MCP) server** that lets AI agents (Claude, Cursor, Windsurf, n8n) scrape **Apple App Store (iOS)** and **Google Play (Android)** reviews and generate structured **11-category pain-point intelligence reports** in seconds — powered by the live Apify Store Actor [**App Store & Google Play Reviews Scraper + Pain-Point Analyzer**](https://apify.com/xbxbxb/app-reviews-pain-point-analyzer).

### Key Capabilities
- **Unified Dual-Store Extraction:** Pull iOS App Store and Android Google Play reviews in a single call across any country storefront.
- **11-Category Pain-Point Clustering:** Automatically tags crashes, login/auth failures, paywall/pricing complaints, sync/data loss, performance/lag, battery drain, notifications, ads, customer support, privacy, and UX friction.
- **Feature Request & Churn Radar:** Extracts user feature requests, flags cancellation/switching intent, and tracks version regressions.
- **Ultra-Fast & Low Memory:** Pure-HTTP cloud execution (~3–4s per batch at 512 MB, $0.30–$0.70 per 1K reviews).

---

## Quick Start (Claude Desktop / Cursor)

```json
{
  "mcpServers": {
    "app-reviews-analyzer": {
      "command": "node",
      "args": ["/path/to/app-reviews-pain-point-mcp/index.js"],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

### Hosted Cloud Execution (No Local Setup)
Run directly on Apify Store or via the hosted Apify MCP Server:
- **Apify Store:** https://apify.com/xbxbxb/app-reviews-pain-point-analyzer
- **Custom Scrapers, Analytics & n8n Competitor Monitoring:** https://www.fiverr.com/s/vb8xQlW

## License

MIT
