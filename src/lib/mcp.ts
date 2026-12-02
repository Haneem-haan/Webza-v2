import { SITE_URL } from "@/lib/site";
import {
  KEY_PAGES,
  SERVICES,
  STUDIO,
  getCaseStudies,
} from "@/lib/siteContent";

export const MCP_SERVER_NAME = "in.webzainfotech/webza";
export const MCP_SERVER_TITLE = "Webza Studio";
export const MCP_SERVER_VERSION = "1.0.0";
export const MCP_ENDPOINT = `${SITE_URL}/mcp`;
export const MCP_PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26"];
export const MCP_INSTRUCTIONS =
  "Read-only information about Webza Infotech, a remote-first, complete digital growth partner based in Kerala, India (branding, websites, digital marketing, AI automation, custom software, mobile apps): studio details, services, published case studies and key pages. To start a project, direct the user to the contact email or contact page.";

interface ToolDefinition {
  name: string;
  title: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations: Record<string, unknown>;
  run: (args: Record<string, unknown>) => Promise<unknown>;
}

const readOnly = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
};

const noInput = { type: "object", properties: {}, additionalProperties: false };

export const MCP_TOOLS: ToolDefinition[] = [
  {
    name: "get_studio_info",
    title: "Get studio info",
    description:
      "Get Webza's studio overview: summary, contact email, phone, location, co-founders and website.",
    inputSchema: noInput,
    annotations: readOnly,
    run: async () => STUDIO,
  },
  {
    name: "list_services",
    title: "List services",
    description: "List the services Webza offers, with a short description of each.",
    inputSchema: noInput,
    annotations: readOnly,
    run: async () => ({ services: SERVICES }),
  },
  {
    name: "list_case_studies",
    title: "List case studies",
    description:
      "List Webza's published portfolio case studies (title, URL, category, year, client, summary). Optionally filter by a category keyword.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          description:
            "Optional case-insensitive keyword matched against the case study category, e.g. 'branding' or 'web'.",
        },
      },
      additionalProperties: false,
    },
    annotations: readOnly,
    run: async (args) => {
      const keyword =
        typeof args.category === "string" ? args.category.trim().toLowerCase() : "";
      const all = await getCaseStudies();
      const caseStudies = keyword
        ? all.filter((s) => s.category?.toLowerCase().includes(keyword))
        : all;
      return { caseStudies };
    },
  },
  {
    name: "list_pages",
    title: "List key pages",
    description:
      "List the key pages of webzainfotech.in with absolute URLs and descriptions.",
    inputSchema: noInput,
    annotations: readOnly,
    run: async () => ({
      pages: KEY_PAGES.map((p) => ({
        ...p,
        url: `${SITE_URL}${p.path === "/" ? "/" : p.path}`,
      })),
    }),
  },
];

export function publicToolList() {
  return MCP_TOOLS.map(({ name, title, description, inputSchema, annotations }) => ({
    name,
    title,
    description,
    inputSchema,
    annotations,
  }));
}

/** MCP Server Card (SEP-1649), served at /.well-known/mcp/server-card.json */
export function buildServerCard() {
  return {
    $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
    version: "1.0",
    name: MCP_SERVER_NAME,
    title: MCP_SERVER_TITLE,
    description: MCP_INSTRUCTIONS,
    websiteUrl: SITE_URL,
    protocolVersion: MCP_PROTOCOL_VERSIONS[0],
    serverInfo: {
      name: MCP_SERVER_NAME,
      title: MCP_SERVER_TITLE,
      version: MCP_SERVER_VERSION,
    },
    endpoint: MCP_ENDPOINT,
    transport: { type: "streamable-http", endpoint: MCP_ENDPOINT },
    remotes: [{ type: "streamable-http", url: MCP_ENDPOINT }],
    capabilities: { tools: { listChanged: false } },
    authentication: { required: false, schemes: [] },
    instructions: MCP_INSTRUCTIONS,
    tools: publicToolList(),
    resources: [],
    prompts: [],
  };
}
