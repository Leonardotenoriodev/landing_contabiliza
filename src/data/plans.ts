export interface PlanItem {
  name: string;
  price: string;
  priceNumeric: string;
  period: string;
  description: string;
  badge: string | null;
  features: string[];
  cta: string;
  highlighted: boolean;
  color: string;
}

export const plans: PlanItem[] = [
  {
    name: "Plano Psi Autônomo",
    price: "R$ 249,99",
    priceNumeric: "249.99",
    period: "/mês",
    description: "Ideal para psicólogos que trabalham de forma independente",
    badge: null,
    features: [
      "Livro Caixa Mensal (receitas/despesas)",
      "Emissão de Recibos para Pacientes",
      "Apuração Mensal do Carnê-Leão",
      "Guia Carnê-Leão (emissão e envio)",
      "Guia INSS Autônomo (elaboração, emissão e envio)",
      "Suporte Básico (e-mail/WhatsApp)",
      "Análise Tributária Semestral (viabilidade PJ)",
      "1 Consultoria Online Mensal (1h)",
    ],
    cta: "Quero Este Plano",
    highlighted: false,
    color: "border-gray-200 hover:border-primary-300",
  },
  {
    name: "Plano Psi Essencial PJ",
    price: "R$ 449,99",
    priceNumeric: "449.99",
    period: "/mês",
    description: "Para consultórios pequenos com até 2 profissionais",
    badge: "Mais Popular",
    features: [
      "Escrituração Contábil Mensal (Simples Nacional)",
      "Apuração de Impostos Mensais (Simples Nacional - DAS)",
      "Emissão de Guias de Impostos (envio DAS)",
      "Gestão do Pró-labore dos Sócios (cálculo, recibos, guias INSS)",
      "Emissão de até 30 Notas Fiscais/mês",
      "Declarações Obrigatórias Mensais e Anuais (federais, estaduais, municipais)",
      "DMED Anual",
      "Distribuição de Lucros Isentos",
      "Suporte Prioritário (e-mail/WhatsApp)",
      "Até 2 Consultorias Online Mensais (1h cada)",
    ],
    cta: "Contratar Agora",
    highlighted: true,
    color: "border-primary-500 ring-2 ring-primary-200",
  },
  {
    name: "Plano Psi Completo PJ",
    price: "R$ 899,99",
    priceNumeric: "899.99",
    period: "/mês",
    description: "Solução completa para clínicas e centros de psicologia",
    badge: "Premium",
    features: [
      "Todos os serviços do Plano Psi Essencial PJ, mais:",
      "Emissão de Notas Fiscais Ilimitadas/mês",
      "Gestão de Folha de Pagamento (até 5 funcionários: holerites, guias INSS/FGTS, eSocial)",
      "Relatórios Contábeis Gerenciais (Balancete, DRE)",
      "Distribuição de Lucros Planejada e Detalhada",
      "Emissão de CNDs (quando solicitado)",
      "Assessoria em Alterações Contratuais Simples",
      "Planejamento Tributário Anual Personalizado",
      "IRPF do Sócio Principal (elaboração e entrega)",
      "Suporte Dedicado e Imediato",
      "Até 5 Consultorias Online Mensais (1h cada - dúvidas e planejamento estratégico)",
    ],
    cta: "Fale com um Especialista",
    highlighted: false,
    color: "border-purple-200 hover:border-purple-300",
  },
];
