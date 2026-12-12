import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import TurndownService from "turndown";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrEntryPath = path.join(rootDir, "dist-ssr", "entry-server.js");

const SITE_URL = "https://www.contabilizapsi.com.br";
const LOGO_URL = `${SITE_URL}/lovable-uploads/babe957e-4ca5-44ee-b893-965475b63ee5.png`;

const templatePath = path.join(distDir, "index.html");
const template = fs.readFileSync(templatePath, "utf-8");

const { render, plans, faqs } = await import(pathToFileURL(ssrEntryPath).href);

const escapeAttr = (str) =>
  str.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const turndown = new TurndownService({
  headingStyle: "atx",
  bulletListMarker: "-",
});
turndown.remove(["svg", "form", "script", "style", "noscript"]);

const extractMainMarkdown = (appHtml) => {
  const mainMatch = appHtml.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const mainHtml = mainMatch ? mainMatch[1] : appHtml;
  const cleanedHtml = mainHtml.replace(/<button\b[^>]*class="[^"]*sr-only[^"]*"[^>]*>[\s\S]*?<\/button>/gi, "");
  return turndown
    .turndown(cleanedHtml)
    .replace(/\n{3,}/g, "\n\n")
    .trim();
};

const organizationNode = {
  "@type": ["Organization", "AccountingService"],
  "@id": `${SITE_URL}/#organization`,
  name: "Contabiliza.PSI",
  url: `${SITE_URL}/`,
  logo: LOGO_URL,
  email: "contato@contabilizapsi.com.br",
  telephone: "+5513997491518",
  taxID: "65.538.417/0001-58",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Ana Costa, 61, CXPST 1220, Gonzaga",
    addressLocality: "Santos",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  areaServed: "BR",
  founder: {
    "@type": "Person",
    name: "Leonardo Tenório Pereira",
    jobTitle: "Contador e Fundador",
    identifier: "CRC-SP 351015/O-8",
  },
  sameAs: [
    "https://www.linkedin.com/company/contabilizapsi",
    "https://www.instagram.com/contabilizapsi/",
  ],
};

const websiteNode = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: "Contabiliza.PSI",
  inLanguage: "pt-BR",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const buildJsonLd = (route) => {
  const pageUrl = route.canonical ?? `${SITE_URL}${route.path}`;
  const graph = [
    organizationNode,
    websiteNode,
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: route.title,
      description: route.description,
      inLanguage: "pt-BR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
    },
  ];

  if (route.path === "/") {
    for (const plan of plans) {
      graph.push({
        "@type": "Service",
        name: plan.name,
        description: plan.description,
        serviceType: "Contabilidade para Psicólogos",
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: "BR",
        offers: {
          "@type": "Offer",
          price: plan.priceNumeric,
          priceCurrency: "BRL",
          url: `${SITE_URL}/#precos`,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: plan.priceNumeric,
            priceCurrency: "BRL",
            unitCode: "MON",
          },
        },
      });
    }

    graph.push({
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replace(/</g, "\\u003c");
};

const routes = [
  {
    path: "/",
    output: "index.html",
    mdOutput: "index.md",
    title: "Contabilidade para Psicólogos | Contabiliza.PSI",
    description:
      "Contabilidade digital para psicólogos autônomos e PJ: impostos, carnê-leão, notas fiscais e abertura de CNPJ. Planos a partir de R$ 249,99.",
    canonical: `${SITE_URL}/`,
    noindex: false,
  },
  {
    path: "/contato",
    output: "contato.html",
    mdOutput: "contato.md",
    title: "Contato | Contabiliza.PSI",
    description:
      "Fale com a Contabiliza.PSI por WhatsApp, e-mail, telefone ou formulário.",
    canonical: `${SITE_URL}/contato`,
    noindex: false,
  },
  {
    path: "/sobre",
    output: "sobre.html",
    mdOutput: "sobre.md",
    title: "Sobre | Contabiliza.PSI",
    description:
      "Quem é o contador por trás da Contabiliza.PSI, especializada em psicólogos.",
    canonical: `${SITE_URL}/sobre`,
    noindex: false,
  },
  {
    path: "/termos",
    output: "termos.html",
    mdOutput: "termos.md",
    title: "Termos de Uso | Contabiliza.PSI",
    description:
      "Condições gerais de uso do site e contratação dos serviços contábeis da Contabiliza.PSI.",
    canonical: `${SITE_URL}/termos`,
    noindex: false,
  },
  {
    path: "/privacidade",
    output: "privacidade.html",
    mdOutput: "privacidade.md",
    title: "Política de Privacidade | Contabiliza.PSI",
    description:
      "Saiba como a Contabiliza.PSI coleta, utiliza e protege seus dados pessoais conforme a LGPD.",
    canonical: `${SITE_URL}/privacidade`,
    noindex: false,
  },
  {
    path: "/404",
    output: "404.html",
    mdOutput: null,
    title: "Página não encontrada | Contabiliza.PSI",
    description:
      "A página solicitada não foi encontrada no site da Contabiliza.PSI.",
    canonical: null,
    noindex: true,
  },
];

for (const route of routes) {
  const appHtml = render(route.path);
  let html = template.replace(
    '<div id="root"></div>',
    () => `<div id="root" data-prerendered-route="${route.path}">${appHtml}</div>`
  );

  const safeTitle = escapeAttr(route.title);
  const safeDesc = escapeAttr(route.description);

  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    () => `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    () => `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    () => `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    () => `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    () => `<meta name="twitter:description" content="${safeDesc}" />`
  );

  if (route.canonical) {
    const safeUrl = escapeAttr(route.canonical);
    html = html.replace(
      /<link\s+rel="canonical"[\s\S]*?\/>/,
      () => `<link rel="canonical" href="${safeUrl}" />`
    );
    html = html.replace(
      /<meta\s+property="og:url"[\s\S]*?\/>/,
      () => `<meta property="og:url" content="${safeUrl}" />`
    );
  } else {
    html = html.replace(/\s*<link\s+rel="canonical"[\s\S]*?\/>/, "");
    html = html.replace(/\s*<meta\s+property="og:url"[\s\S]*?\/>/, "");
  }

  const headAdditions = [];
  if (route.noindex) {
    headAdditions.push('  <meta name="robots" content="noindex" />');
  }
  headAdditions.push(`  <script type="application/ld+json">${buildJsonLd(route)}</script>`);

  html = html.replace("</head>", () => `${headAdditions.join("\n")}\n</head>`);

  const outPath = path.join(distDir, route.output);
  fs.writeFileSync(outPath, html, "utf-8");
  console.log(`Prerendered ${route.path} -> dist/${route.output}`);

  if (route.mdOutput) {
    const markdown = extractMainMarkdown(appHtml);
    fs.writeFileSync(path.join(distDir, route.mdOutput), `${markdown}\n`, "utf-8");
    console.log(`Generated dist/${route.mdOutput}`);
  }
}

const sitemapUrls = routes
  .filter((route) => !route.noindex && route.canonical)
  .map((route) => `  <url>\n    <loc>${route.canonical}</loc>\n  </url>`)
  .join("\n");

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls}
</urlset>
`;

fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf-8");
console.log("Generated dist/sitemap.xml");

const pageLinksMd = routes
  .filter((route) => route.mdOutput)
  .map((route) => `- [${route.title}](${SITE_URL}/${route.mdOutput}): ${route.description}`)
  .join("\n");

const plansSummaryMd = plans
  .map((plan) => `- **${plan.name}**: ${plan.price}${plan.period} — ${plan.description}`)
  .join("\n");

const llmsTxt = `# Contabiliza.PSI

> Contabilidade digital especializada para psicólogos autônomos e PJ em todo o Brasil: impostos, carnê-leão, notas fiscais, abertura de CNPJ, DMED e suporte dedicado.

## Páginas em Markdown

${pageLinksMd}

## Planos

${plansSummaryMd}

## Contato e Dados Oficiais

- Empresa: Contabiliza.PSI
- Responsável Técnico: Leonardo Tenório Pereira, Contador e Fundador (CRC-SP 351015/O-8)
- CNPJ: 65.538.417/0001-58
- Endereço: Av. Ana Costa, 61, CXPST 1220, Gonzaga, Santos-SP
- E-mail: contato@contabilizapsi.com.br
- Telefone: (13) 99749-1518 (+5513997491518)
- WhatsApp: https://wa.me/message/LIZKZRGRXQFNF1
- LinkedIn: https://www.linkedin.com/company/contabilizapsi
- Instagram: https://www.instagram.com/contabilizapsi/
- Site: ${SITE_URL}/

## MCP (Model Context Protocol)

- Endpoint (somente leitura, Streamable HTTP): ${SITE_URL}/mcp
- Server Card: ${SITE_URL}/.well-known/mcp/server-card.json
`;

fs.writeFileSync(path.join(distDir, "llms.txt"), llmsTxt, "utf-8");
console.log("Generated dist/llms.txt");
