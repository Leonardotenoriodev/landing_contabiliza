import { plans } from "@/data/plans";

interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args?: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContextLike {
  registerTool?: (tool: WebMcpToolDefinition) => void;
}

type DocumentWithModelContext = Document & { modelContext?: ModelContextLike };
type NavigatorWithModelContext = Navigator & { modelContext?: ModelContextLike };

const ALLOWED_PAGE_FILES: Record<string, string> = {
  inicio: "/index.md",
  contato: "/contato.md",
  sobre: "/sobre.md",
  termos: "/termos.md",
  privacidade: "/privacidade.md",
};

const ROUTE_ALIASES: Record<string, string> = {
  "/": "inicio",
  index: "inicio",
  home: "inicio",
  "/contato": "contato",
  "/sobre": "sobre",
  "/termos": "termos",
  "/privacidade": "privacidade",
};

let registered = false;

export function registerWebMcpTools(): void {
  if (registered || typeof document === "undefined" || typeof navigator === "undefined") {
    return;
  }

  const modelContext =
    (document as DocumentWithModelContext).modelContext ??
    (navigator as NavigatorWithModelContext).modelContext;

  if (!modelContext || typeof modelContext.registerTool !== "function") {
    return;
  }

  registered = true;

  try {
    modelContext.registerTool({
      name: "informacoes_contabilizapsi",
      description:
        "Retorna dados oficiais, canais de contato, endereço, CNPJ, responsável técnico e resumo dos planos da Contabiliza.PSI.",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: async () => ({
        nome: "Contabiliza.PSI",
        site: "https://www.contabilizapsi.com.br/",
        email: "contato@contabilizapsi.com.br",
        telefone: "(13) 99749-1518",
        whatsapp: "https://wa.me/message/LIZKZRGRXQFNF1",
        cnpj: "65.538.417/0001-58",
        endereco: "Av. Ana Costa, 61, CXPST 1220, Gonzaga, Santos-SP",
        responsavel: "Leonardo Tenório Pereira, Contador e Fundador, CRC-SP 351015/O-8",
        redesSociais: {
          linkedin: "https://www.linkedin.com/company/contabilizapsi",
          instagram: "https://www.instagram.com/contabilizapsi/",
        },
        planos: plans.map((plan) => ({
          nome: plan.name,
          preco: `${plan.price}${plan.period}`,
          descricao: plan.description,
        })),
      }),
    });

    modelContext.registerTool({
      name: "ler_pagina",
      description: "Lê o conteúdo em Markdown de uma página do site Contabiliza.PSI.",
      inputSchema: {
        type: "object",
        properties: {
          pagina: {
            type: "string",
            enum: ["inicio", "contato", "sobre", "termos", "privacidade"],
            description:
              "Identificador da página: inicio, contato, sobre, termos ou privacidade.",
          },
        },
        required: ["pagina"],
        additionalProperties: false,
      },
      execute: async (args) => {
        const raw =
          typeof args?.pagina === "string" ? args.pagina.trim().toLowerCase() : "";
        const pageKey = ROUTE_ALIASES[raw] ?? raw;
        const fileUrl = ALLOWED_PAGE_FILES[pageKey];

        if (!fileUrl) {
          return {
            error:
              "Página inválida. Opções permitidas: inicio, contato, sobre, termos, privacidade.",
          };
        }

        const response = await fetch(fileUrl, {
          headers: { Accept: "text/markdown" },
        });
        if (!response.ok) {
          return { error: `Não foi possível carregar ${fileUrl} (${response.status}).` };
        }
        return await response.text();
      },
    });
  } catch {
    // Ignora falhas de registro em navegadores com implementações experimentais
  }
}
