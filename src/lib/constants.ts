import { Question, StressProfile } from "./types";

// Perguntas do Quiz
export const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    question: "Como você se sente em relação aos desafios burocráticos no novo país?",
    options: [
      { text: "Muito confiante e preparado", score: 1 },
      { text: "Um pouco inseguro, mas consigo lidar", score: 2 },
      { text: "Bastante ansioso e confuso", score: 3 },
      { text: "Extremamente sobrecarregado", score: 4 },
    ],
  },
  {
    id: 2,
    question: "Com que frequência você sente saudades de casa?",
    options: [
      { text: "Raramente, estou bem adaptado", score: 1 },
      { text: "Às vezes, mas é controlável", score: 2 },
      { text: "Frequentemente, afeta meu dia a dia", score: 3 },
      { text: "Constantemente, é muito difícil", score: 4 },
    ],
  },
  {
    id: 3,
    question: "Como está sua adaptação ao idioma local?",
    options: [
      { text: "Fluente ou quase fluente", score: 1 },
      { text: "Consigo me comunicar bem", score: 2 },
      { text: "Tenho dificuldades frequentes", score: 3 },
      { text: "Não consigo me comunicar adequadamente", score: 4 },
    ],
  },
  {
    id: 4,
    question: "Como você avalia seu nível de stress no último mês?",
    options: [
      { text: "Baixo, me sinto tranquilo", score: 1 },
      { text: "Moderado, alguns momentos difíceis", score: 2 },
      { text: "Alto, frequentemente estressado", score: 3 },
      { text: "Crítico, afeta minha saúde", score: 4 },
    ],
  },
  {
    id: 5,
    question: "Você tem uma rede de apoio no novo país?",
    options: [
      { text: "Sim, tenho amigos e família por perto", score: 1 },
      { text: "Tenho alguns contatos", score: 2 },
      { text: "Poucos contatos, me sinto isolado", score: 3 },
      { text: "Nenhum, estou completamente sozinho", score: 4 },
    ],
  },
];

// Perfis de Stress
export const STRESS_PROFILES: Record<
  StressProfile,
  {
    title: string;
    description: string;
    recommendations: string[];
    color: string;
  }
> = {
  "baixo-stress": {
    title: "Adaptação Tranquila",
    description:
      "Você está lidando muito bem com os desafios da imigração! Seu nível de stress é baixo e você demonstra resiliência.",
    recommendations: [
      "Continue mantendo sua rotina de autocuidado",
      "Compartilhe suas experiências positivas com outros imigrantes",
      "Explore novas oportunidades de crescimento pessoal",
      "Mantenha contato regular com sua rede de apoio",
    ],
    color: "from-emerald-400 to-teal-500",
  },
  "stress-moderado": {
    title: "Adaptação em Progresso",
    description:
      "Você está no caminho certo, mas enfrenta alguns desafios. É normal sentir stress moderado durante a adaptação.",
    recommendations: [
      "Estabeleça uma rotina diária estruturada",
      "Pratique técnicas de relaxamento (meditação, yoga)",
      "Conecte-se com comunidades de imigrantes",
      "Celebre pequenas vitórias no processo de adaptação",
      "Considere buscar apoio profissional se necessário",
    ],
    color: "from-blue-400 to-cyan-500",
  },
  "stress-alto": {
    title: "Desafios Significativos",
    description:
      "Você está enfrentando níveis elevados de stress. É importante tomar medidas ativas para cuidar da sua saúde mental.",
    recommendations: [
      "Priorize seu bem-estar mental e físico",
      "Busque apoio profissional (psicólogo, terapeuta)",
      "Estabeleça limites saudáveis em suas atividades",
      "Pratique exercícios físicos regularmente",
      "Conecte-se com grupos de apoio para imigrantes",
      "Use o Guia para estratégias práticas de redução de stress",
    ],
    color: "from-orange-400 to-amber-500",
  },
  "stress-critico": {
    title: "Atenção Urgente Necessária",
    description:
      "Seu nível de stress está em um ponto crítico. É fundamental buscar ajuda profissional imediatamente.",
    recommendations: [
      "URGENTE: Busque apoio profissional de saúde mental",
      "Entre em contato com serviços de emergência se necessário",
      "Converse com pessoas de confiança sobre como se sente",
      "Reduza compromissos não essenciais temporariamente",
      "Use o Guia como complemento ao acompanhamento profissional",
      "Lembre-se: pedir ajuda é um sinal de força, não fraqueza",
    ],
    color: "from-red-400 to-rose-500",
  },
};

// Produto
export const PRODUCT = {
  id: "guia-imigrante-desestressado",
  name: "Guia do Imigrante Desestressado",
  price: 4.90,
  currency: "€",
  description:
    "Um guia completo com estratégias práticas para reduzir o stress da imigração e construir uma vida equilibrada no novo país.",
  features: [
    "Técnicas comprovadas de gerenciamento de stress",
    "Estratégias de adaptação cultural",
    "Guia de recursos e serviços essenciais",
    "Exercícios práticos de autocuidado",
    "Comunidade exclusiva de suporte",
    "Atualizações gratuitas vitalícias",
  ],
  guarantees: [
    "Acesso imediato após o pagamento",
    "Suporte por email em até 24h",
    "Conteúdo atualizado regularmente",
  ],
};

// Depoimentos
export const TESTIMONIALS = [
  {
    name: "Maria Silva",
    country: "Brasil → Portugal",
    text: "Este guia mudou minha vida! Consegui reduzir meu stress em 80% e finalmente me sinto em casa.",
    rating: 5,
  },
  {
    name: "Carlos Mendes",
    country: "Brasil → Canadá",
    text: "As estratégias práticas me ajudaram a superar a ansiedade da adaptação. Recomendo muito!",
    rating: 5,
  },
  {
    name: "Ana Costa",
    country: "Brasil → Alemanha",
    text: "Finalmente encontrei um recurso que entende os desafios reais da imigração. Valeu cada centavo!",
    rating: 5,
  },
];

// Função para calcular perfil de stress
export const calculateStressProfile = (totalScore: number): StressProfile => {
  if (totalScore <= 7) return "baixo-stress";
  if (totalScore <= 12) return "stress-moderado";
  if (totalScore <= 16) return "stress-alto";
  return "stress-critico";
};
