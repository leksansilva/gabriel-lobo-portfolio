export const plansContent = {
  eyebrow: 'Planos',
  title: 'Escolha o ritmo do seu acompanhamento',
  description:
    'Todos os planos incluem avaliação física completa, plano alimentar personalizado e suporte por mensagem.',
  disclaimer:
    'Os valores são informados pelo WhatsApp, conforme orientação do Código de Ética do Conselho Federal de Nutricionistas.',
  action: { label: 'Consultar valores' },
  items: [
    {
      name: 'Mensal',
      isHighlighted: false,
      features: [
        'Consulta única',
        'Avaliação física completa',
        'Plano alimentar personalizado',
        'Ajustes em até 15 dias',
        'Suporte via mensagens para dúvidas e ajustes',
      ],
    },
    {
      name: 'Trimestral',
      isHighlighted: true,
      features: [
        '3 meses de acompanhamento',
        'Avaliação física completa',
        'Plano alimentar personalizado',
        'Reavaliação a cada consulta',
        'Ajustes no plano a qualquer momento',
        'Suporte por mensagem',
      ],
    },
    {
      name: 'Semestral',
      isHighlighted: false,
      features: [
        '6 meses de acompanhamento',
        'Avaliação física completa',
        'Plano alimentar personalizado',
        'Ajustes ilimitados no plano',
        'Reavaliações frequentes',
        'Suporte por mensagem',
      ],
    },
    {
      name: 'Anual',
      isHighlighted: false,
      features: [
        '12 meses de acompanhamento',
        'Avaliação física completa',
        'Plano alimentar personalizado',
        'Planejamento para cada fase do ano',
        'Suporte contínuo',
        'Estratégia para resultados duradouros',
      ],
    },
  ],
} as const;
