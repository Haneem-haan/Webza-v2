"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CONTACT_EMAIL } from "@/lib/site";
import { KEY_PAGES, SERVICES, STUDIO } from "@/lib/siteInfo";

/**
 * Registers WebMCP tools (https://webmachinelearning.github.io/webmcp/) so
 * in-browser AI agents can query the studio and navigate the site without
 * scraping the DOM. Does nothing in browsers without navigator.modelContext.
 */

interface WebMcpToolResult {
  content: { type: "text"; text: string }[];
  isError?: boolean;
}

interface WebMcpTool {
  name: string;
  title?: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: Record<string, unknown>;
  execute: (input: Record<string, unknown>) => Promise<WebMcpToolResult>;
}

interface ModelContext {
  registerTool?: (tool: WebMcpTool, options?: { signal?: AbortSignal }) => unknown;
  unregisterTool?: (name: string) => void;
  provideContext?: (context: { tools: WebMcpTool[] }) => void;
}

const text = (value: unknown): WebMcpToolResult => ({
  content: [
    {
      type: "text",
      text: typeof value === "string" ? value : JSON.stringify(value, null, 2),
    },
  ],
});

const noInput = { type: "object", properties: {}, additionalProperties: false };
const readOnly = { readOnlyHint: true };
const pagePaths = KEY_PAGES.map((page) => page.path);

export default function WebMcpTools() {
  const router = useRouter();

  useEffect(() => {
    const modelContext = (navigator as Navigator & { modelContext?: ModelContext })
      .modelContext;
    if (!modelContext) return;

    const tools: WebMcpTool[] = [
      {
        name: "get_studio_info",
        title: "Get studio info",
        description:
          "Get Webza's studio overview: summary, contact email, phone, location and co-founders.",
        inputSchema: noInput,
        annotations: readOnly,
        execute: async () => text(STUDIO),
      },
      {
        name: "list_services",
        title: "List services",
        description: "List the services Webza offers, with a short description of each.",
        inputSchema: noInput,
        annotations: readOnly,
        execute: async () => text({ services: SERVICES }),
      },
      {
        name: "list_case_studies",
        title: "List case studies",
        description:
          "List Webza's published portfolio case studies with title, category, year, client, summary and URL.",
        inputSchema: noInput,
        annotations: readOnly,
        execute: async () => {
          const response = await fetch("/api/projects", {
            headers: { Accept: "application/json" },
          });
          if (!response.ok) {
            return { ...text("Case studies are currently unavailable."), isError: true };
          }
          const data = (await response.json()) as {
            projects?: {
              title: string;
              slug: string;
              category?: string;
              year?: string;
              client?: string;
              description?: string;
            }[];
          };
          return text({
            caseStudies: (data.projects ?? []).map((project) => ({
              title: project.title,
              category: project.category,
              year: project.year,
              client: project.client,
              description: project.description,
              url: `${window.location.origin}/work/${project.slug}`,
            })),
          });
        },
      },
      {
        name: "navigate_to_page",
        title: "Navigate to page",
        description:
          "Open one of the site's key pages in this tab: home, about, selected work, contact, privacy policy or terms.",
        inputSchema: {
          type: "object",
          properties: {
            path: {
              type: "string",
              enum: pagePaths,
              description: KEY_PAGES.map((p) => `${p.path} = ${p.name}`).join("; "),
            },
          },
          required: ["path"],
          additionalProperties: false,
        },
        execute: async (input) => {
          const path = String(input.path ?? "");
          if (!pagePaths.includes(path as (typeof pagePaths)[number])) {
            return { ...text(`Unknown page. Use one of: ${pagePaths.join(", ")}`), isError: true };
          }
          router.push(path);
          return text(`Navigating to ${path}.`);
        },
      },
      {
        name: "draft_project_inquiry",
        title: "Draft project inquiry",
        description:
          "Prepare a project inquiry email to Webza. Returns a mailto: link with the details filled in; nothing is sent. The user must open the link and send the email themselves.",
        inputSchema: {
          type: "object",
          properties: {
            company: { type: "string", description: "Company or client name." },
            email: { type: "string", description: "Email address Webza should reply to." },
            phone: { type: "string", description: "Optional phone number." },
            message: {
              type: "string",
              description: "What the user wants built, goals, timeline and budget.",
            },
          },
          required: ["company", "email", "message"],
          additionalProperties: false,
        },
        annotations: readOnly,
        execute: async (input) => {
          const company = String(input.company ?? "").trim();
          const email = String(input.email ?? "").trim();
          const phone = String(input.phone ?? "").trim();
          const message = String(input.message ?? "").trim();
          const subject = encodeURIComponent(`Project inquiry from ${company}`);
          const body = encodeURIComponent(
            [
              `Company Name: ${company}`,
              `Email: ${email}`,
              phone ? `Phone Number: ${phone}` : "",
              "",
              message,
            ]
              .filter((line, i) => line !== "" || i === 3)
              .join("\n")
          );
          return text({
            to: CONTACT_EMAIL,
            mailto: `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`,
            note: "Nothing has been sent. Ask the user to open the mailto link and send it.",
          });
        },
      },
    ];

    const controller = new AbortController();
    try {
      if (typeof modelContext.registerTool === "function") {
        for (const tool of tools) {
          modelContext.registerTool(tool, { signal: controller.signal });
        }
      } else if (typeof modelContext.provideContext === "function") {
        modelContext.provideContext({ tools });
      }
    } catch (error) {
      console.warn("WebMCP tool registration failed.", error);
    }

    return () => {
      controller.abort();
      if (typeof modelContext.unregisterTool === "function") {
        for (const tool of tools) {
          try {
            modelContext.unregisterTool(tool.name);
          } catch {
            // Already removed via the abort signal.
          }
        }
      }
    };
  }, [router]);

  return null;
}
