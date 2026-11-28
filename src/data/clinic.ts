/**
 * Fonte única de verdade da clínica.
 * Dados de contato são PLACEHOLDERS de teste — trocar antes de publicar.
 */
export const clinic = {
  name: 'Clínica Aurora Odontologia',
  shortName: 'Aurora',
  city: 'Barretos',
  state: 'SP',
  neighborhood: 'Vila Aurora',
  foundedYear: 2013,

  // Placeholders — não são números reais
  phoneDisplay: '(17) 00000-0000',
  phoneHref: 'tel:+5517000000000',
  whatsappDisplay: '(17) 00000-0000',
  whatsappHref:
    'https://wa.me/5517000000000?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.',
  email: 'contato@auroraodontologia.com.br',

  hours: [
    { days: 'Segunda a sexta', time: '08h às 18h' },
    { days: 'Sábado', time: '08h às 12h' },
    { days: 'Domingo e feriados', time: 'Fechado' },
  ],

  nav: [
    { href: '#servicos', label: 'Serviços' },
    { href: '#campanha', label: 'Avaliação' },
    { href: '#clinica', label: 'A clínica' },
    { href: '#localizacao', label: 'Localização' },
  ],

  trust: [
    {
      icon: 'heart',
      title: 'Atendimento humanizado',
      text: 'Escuta antes de qualquer procedimento.',
    },
    {
      icon: 'chat',
      title: 'Tudo explicado antes',
      text: 'Você entende o porquê de cada etapa.',
    },
    {
      icon: 'clock',
      title: 'Horário que cabe',
      text: 'Agenda pensada para a sua rotina.',
    },
    {
      icon: 'pin',
      title: 'Perto de você',
      text: 'No bairro Vila Aurora, em Barretos.',
    },
  ],

  services: [
    {
      icon: 'sparkle',
      title: 'Limpeza e prevenção',
      text: 'Remoção de tártaro e placa, polimento e orientação de higiene para manter o sorriso saudável entre as consultas.',
    },
    {
      icon: 'braces',
      title: 'Ortodontia',
      text: 'Aparelhos fixos e alinhadores para corrigir alinhamento e mordida, com acompanhamento próximo a cada ajuste.',
    },
    {
      icon: 'canal',
      title: 'Tratamento de canal',
      text: 'Endodontia para salvar o dente quando a dor já chegou à raiz — com anestesia e o mínimo de desconforto.',
    },
    {
      icon: 'shield',
      title: 'Remoção de cáries',
      text: 'Restaurações que devolvem forma e função ao dente, com resina na cor natural do seu sorriso.',
    },
    {
      icon: 'wrench',
      title: 'Manutenção de aparelho fixo',
      text: 'Ajustes, troca de borrachinhas e reparos para o tratamento ortodôntico não perder o ritmo.',
    },
  ],

  campaign: {
    eyebrow: 'Campanha de boas-vindas',
    title: 'Sua primeira avaliação é por nossa conta.',
    text: 'Venha conhecer a clínica sem compromisso. Na avaliação inicial, olhamos o seu sorriso por inteiro, explicamos o que encontramos e montamos um plano de tratamento — sem custo e sem obrigação de fechar nada no mesmo dia.',
    benefits: [
      {
        title: 'Avaliação clínica completa',
        text: 'Exame do sorriso inteiro, não só do dente que dói.',
      },
      {
        title: 'Plano explicado em linguagem simples',
        text: 'O que precisa ser feito, em que ordem e por quê.',
      },
      {
        title: 'Orçamento sem compromisso',
        text: 'Você decide com calma, sem pressão na cadeira.',
      },
    ],
    note: 'Válido para novos pacientes, mediante agendamento. Não inclui exames de imagem.',
  },

  history: [
    'A Aurora começou em 2013, numa sala alugada com uma cadeira só. A fila era pequena, mas a conversa era longa: cada paciente saía sabendo exatamente o que tinha e o que viria depois.',
    'Mais de uma década depois, a estrutura cresceu — hoje são cinco especialidades sob o mesmo teto —, mas o combinado continua o mesmo: ninguém aqui é atendido com pressa, e nenhum tratamento começa antes de você entender o porquê.',
  ],

  stats: [
    { value: '2013', label: 'Ano de fundação' },
    { value: '+9 mil', label: 'Atendimentos' },
    { value: '5', label: 'Especialidades' },
  ],

  faq: [
    {
      q: 'A avaliação inicial é mesmo gratuita?',
      a: 'Sim. A primeira avaliação é sem custo para novos pacientes e inclui exame clínico e explicação do plano de tratamento. Exames de imagem, quando necessários, são cobrados à parte.',
    },
    {
      q: 'Quanto tempo dura um tratamento de canal?',
      a: 'Depende do dente e do grau de infecção. Na maioria dos casos, resolvemos em uma ou duas sessões de cerca de uma hora.',
    },
    {
      q: 'O aparelho soltou. O que eu faço?',
      a: 'Não tente colar em casa. Ligue ou mande mensagem que encaixamos você na agenda o quanto antes, para o tratamento não perder o ritmo.',
    },
    {
      q: 'Dói fazer limpeza?',
      a: 'Pode haver sensibilidade durante a remoção do tártaro, principalmente se a gengiva estiver inflamada. Ajustamos o ritmo e, se precisar, usamos anestesia tópica.',
    },
    {
      q: 'Vocês atendem convênio?',
      a: 'O atendimento é particular. Emitimos recibo e documentação para você solicitar reembolso ao seu convênio, quando houver essa cobertura.',
    },
  ],
} as const;
