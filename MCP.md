# Hertz Documentation MCP — deployment specification

The website publishes machine-readable documentation at `/api/docs.json`, current capability metadata at `/api/status.json`, and a health response at `/api/health.json`.

**A hosted MCP endpoint is not deployed yet.** The website currently builds to static GitHub Pages output. These JSON resources are useful inputs to a separately hosted MCP service, but they are not themselves an MCP transport endpoint.

## Proposed remote service

- Transport: MCP Streamable HTTP.
- Endpoint: publish an exact URL only after deployment and verification.
- Read-only tools: `search_hertz_docs`, `get_hertz_doc`, `get_hertz_api_reference`, `get_hertz_language_status`, `get_hertz_examples`, `get_hertz_cli_reference`, `get_hertz_releases`, `get_hertz_repositories`.
- Tool results should include source URLs, maturity status (Implemented/Experimental/Proposal/Planned), and language/tool version.
- No arbitrary code execution, repository writes, private data access, or filesystem access.

## Suggested deployment boundary

Deploy a separately hosted MCP service that consumes public docs JSON and public GitHub metadata. Apply schema validation, request timeouts, bounded response sizes, rate limiting, logging, and caching. Keep any GitHub token server-side.

## Generic client configuration (after deployment)

```json
{
  "mcpServers": {
    "hertz-docs": {
      "url": "<verified-streamable-http-endpoint>"
    }
  }
}
```

Replace the placeholder only after the service URL and transport are verified with a real MCP client. This is an example, not a live connection string.
