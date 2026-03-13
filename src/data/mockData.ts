// Dados fictícios para o CRM Clium

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  avatar: string;
  tags: string[];
  stage: 'lead' | 'engaged' | 'qualified' | 'opportunity' | 'won' | 'lost';
  value?: number;
  assignedTo: string;
  createdAt: Date;
  lastActivity: Date;
  source: string;
}

export interface Message {
  id: string;
  contactId: string;
  content: string;
  sender: 'contact' | 'user' | 'ai';
  senderName: string;
  timestamp: Date;
  read: boolean;
}

export interface Conversation {
  id: string;
  contactId: string;
  contact: Contact;
  messages: Message[];
  lastMessage: Message;
  unreadCount: number;
  status: 'active' | 'waiting' | 'resolved';
}

export interface Activity {
  id: string;
  contactId: string;
  type: 'call' | 'email' | 'meeting' | 'note' | 'task' | 'deal';
  title: string;
  description: string;
  date: Date;
  completed: boolean;
  assignedTo: string;
}

// Vendedores
export const sellers = [
  { id: '1', name: 'Carlos Silva', avatar: 'CS', email: 'carlos@clium.com' },
  { id: '2', name: 'Ana Paula', avatar: 'AP', email: 'ana@clium.com' },
  { id: '3', name: 'Roberto Lima', avatar: 'RL', email: 'roberto@clium.com' },
  { id: '4', name: 'Mariana Costa', avatar: 'MC', email: 'mariana@clium.com' },
];

// Contatos fictícios
export const contacts: Contact[] = [
  {
    id: '1',
    name: 'João Mendes',
    email: 'joao.mendes@email.com',
    phone: '(11) 99999-1234',
    company: 'Construtora Horizonte',
    avatar: 'JM',
    tags: ['Piscina', 'Residencial', 'Alto Valor'],
    stage: 'opportunity',
    value: 45000,
    assignedTo: '1',
    createdAt: new Date('2024-01-10'),
    lastActivity: new Date('2024-01-22'),
    source: 'Google Ads',
  },
  {
    id: '2',
    name: 'Maria Santos',
    email: 'maria.santos@empresa.com',
    phone: '(11) 98888-5678',
    company: 'Hotel Beira Mar',
    avatar: 'MS',
    tags: ['Piscina Comercial', 'Urgente'],
    stage: 'qualified',
    value: 120000,
    assignedTo: '2',
    createdAt: new Date('2024-01-08'),
    lastActivity: new Date('2024-01-21'),
    source: 'Indicação',
  },
  {
    id: '3',
    name: 'Pedro Oliveira',
    email: 'pedro.oliveira@gmail.com',
    phone: '(21) 97777-9012',
    avatar: 'PO',
    tags: ['Piscina', 'Orçamento'],
    stage: 'engaged',
    value: 35000,
    assignedTo: '1',
    createdAt: new Date('2024-01-15'),
    lastActivity: new Date('2024-01-20'),
    source: 'Instagram',
  },
  {
    id: '4',
    name: 'Fernanda Lima',
    email: 'fernanda@construtora.com',
    phone: '(11) 96666-3456',
    company: 'Lima Construções',
    avatar: 'FL',
    tags: ['Piscina Aquecida', 'Premium'],
    stage: 'won',
    value: 78000,
    assignedTo: '2',
    createdAt: new Date('2024-01-05'),
    lastActivity: new Date('2024-01-18'),
    source: 'Site',
  },
  {
    id: '5',
    name: 'Ricardo Souza',
    email: 'ricardo.souza@email.com',
    phone: '(11) 95555-7890',
    avatar: 'RS',
    tags: ['Piscina', 'Primeiro Contato'],
    stage: 'lead',
    assignedTo: '3',
    createdAt: new Date('2024-01-20'),
    lastActivity: new Date('2024-01-22'),
    source: 'Facebook',
  },
  {
    id: '6',
    name: 'Carla Rodrigues',
    email: 'carla.r@hotmail.com',
    phone: '(21) 94444-1234',
    avatar: 'CR',
    tags: ['Manutenção', 'Recorrente'],
    stage: 'engaged',
    assignedTo: '4',
    createdAt: new Date('2024-01-12'),
    lastActivity: new Date('2024-01-19'),
    source: 'WhatsApp',
  },
  {
    id: '7',
    name: 'Bruno Almeida',
    email: 'bruno.almeida@empresa.com',
    phone: '(11) 93333-5678',
    company: 'Almeida & Filhos',
    avatar: 'BA',
    tags: ['Piscina Grande', 'Comercial'],
    stage: 'opportunity',
    value: 95000,
    assignedTo: '1',
    createdAt: new Date('2024-01-07'),
    lastActivity: new Date('2024-01-21'),
    source: 'Google Ads',
  },
  {
    id: '8',
    name: 'Juliana Costa',
    email: 'juliana.costa@gmail.com',
    phone: '(11) 92222-9012',
    avatar: 'JC',
    tags: ['Orçamento', 'Residencial'],
    stage: 'lost',
    value: 28000,
    assignedTo: '3',
    createdAt: new Date('2024-01-03'),
    lastActivity: new Date('2024-01-15'),
    source: 'Indicação',
  },
  {
    id: '9',
    name: 'Marcos Ferreira',
    email: 'marcos.f@construtora.com',
    phone: '(21) 91111-3456',
    company: 'Ferreira Engenharia',
    avatar: 'MF',
    tags: ['Piscina Olímpica', 'Alto Valor'],
    stage: 'qualified',
    value: 250000,
    assignedTo: '2',
    createdAt: new Date('2024-01-09'),
    lastActivity: new Date('2024-01-22'),
    source: 'LinkedIn',
  },
  {
    id: '10',
    name: 'Patrícia Nunes',
    email: 'patricia.nunes@email.com',
    phone: '(11) 90000-7890',
    avatar: 'PN',
    tags: ['Piscina', 'Follow-up'],
    stage: 'engaged',
    assignedTo: '4',
    createdAt: new Date('2024-01-18'),
    lastActivity: new Date('2024-01-21'),
    source: 'Site',
  },
];

// Conversas com mensagens - Exemplo principal: João querendo comprar piscina
export const conversations: Conversation[] = [
  {
    id: '1',
    contactId: '1',
    contact: contacts[0],
    status: 'active',
    unreadCount: 2,
    messages: [
      {
        id: 'm1',
        contactId: '1',
        content: 'Olá! Vi o anúncio de vocês no Google. Estou interessado em uma piscina para minha casa nova.',
        sender: 'contact',
        senderName: 'João Mendes',
        timestamp: new Date('2024-01-10T10:30:00'),
        read: true,
      },
      {
        id: 'm2',
        contactId: '1',
        content: 'Olá João! Que ótimo receber seu contato. Sou o Carlos, especialista em piscinas. Para começarmos, você já tem ideia do tamanho que deseja? E o terreno já está preparado?',
        sender: 'user',
        senderName: 'Carlos Silva',
        timestamp: new Date('2024-01-10T10:35:00'),
        read: true,
      },
      {
        id: 'm3',
        contactId: '1',
        content: 'Pensei em algo em torno de 8x4 metros. O terreno está limpo, só precisa da escavação. Quanto fica mais ou menos?',
        sender: 'contact',
        senderName: 'João Mendes',
        timestamp: new Date('2024-01-10T14:20:00'),
        read: true,
      },
      {
        id: 'm4',
        contactId: '1',
        content: '[IA] Lead qualificado: João demonstra interesse genuíno e tem terreno pronto. Recomendação: agendar visita técnica e apresentar opções de acabamento premium.',
        sender: 'ai',
        senderName: 'Clium IA',
        timestamp: new Date('2024-01-10T14:21:00'),
        read: true,
      },
      {
        id: 'm5',
        contactId: '1',
        content: 'João, para uma piscina 8x4m de vinil com acabamento padrão, estamos na faixa de R$ 40.000 a R$ 50.000. Mas temos opções premium com aquecimento solar que ficam super em conta a longo prazo. Posso agendar uma visita técnica para fazer o orçamento certinho?',
        sender: 'user',
        senderName: 'Carlos Silva',
        timestamp: new Date('2024-01-10T14:45:00'),
        read: true,
      },
      {
        id: 'm6',
        contactId: '1',
        content: 'Interessante! Aquecimento solar me interessa sim. Pode ser quinta-feira às 14h?',
        sender: 'contact',
        senderName: 'João Mendes',
        timestamp: new Date('2024-01-10T15:00:00'),
        read: true,
      },
      {
        id: 'm7',
        contactId: '1',
        content: 'Perfeito! Agendado para quinta às 14h. Vou no endereço que está no cadastro. Até lá, João!',
        sender: 'user',
        senderName: 'Carlos Silva',
        timestamp: new Date('2024-01-10T15:05:00'),
        read: true,
      },
      {
        id: 'm8',
        contactId: '1',
        content: 'Carlos, fiz a visita e gostei muito da proposta! Só preciso conversar com minha esposa. Vocês fazem financiamento?',
        sender: 'contact',
        senderName: 'João Mendes',
        timestamp: new Date('2024-01-22T09:30:00'),
        read: false,
      },
      {
        id: 'm9',
        contactId: '1',
        content: 'Fazemos sim! Em até 12x sem juros no cartão ou parcelamento próprio em até 24x. Qualquer dúvida da sua esposa, estou à disposição!',
        sender: 'user',
        senderName: 'Carlos Silva',
        timestamp: new Date('2024-01-22T09:45:00'),
        read: false,
      },
    ],
    lastMessage: {
      id: 'm9',
      contactId: '1',
      content: 'Fazemos sim! Em até 12x sem juros no cartão ou parcelamento próprio em até 24x.',
      sender: 'user',
      senderName: 'Carlos Silva',
      timestamp: new Date('2024-01-22T09:45:00'),
      read: false,
    },
  },
  {
    id: '2',
    contactId: '2',
    contact: contacts[1],
    status: 'waiting',
    unreadCount: 1,
    messages: [
      {
        id: 'm10',
        contactId: '2',
        content: 'Boa tarde! Sou gerente do Hotel Beira Mar e precisamos de uma piscina grande para nosso novo bloco. É urgente!',
        sender: 'contact',
        senderName: 'Maria Santos',
        timestamp: new Date('2024-01-08T14:00:00'),
        read: true,
      },
      {
        id: 'm11',
        contactId: '2',
        content: '[IA] Lead de alto valor detectado: Projeto comercial com urgência. Prioridade máxima. Estimativa: R$ 100k-150k.',
        sender: 'ai',
        senderName: 'Clium IA',
        timestamp: new Date('2024-01-08T14:01:00'),
        read: true,
      },
      {
        id: 'm12',
        contactId: '2',
        content: 'Maria, boa tarde! Sou a Ana Paula. Para projetos comerciais temos uma equipe especializada. Qual o tamanho estimado e prazo que precisam?',
        sender: 'user',
        senderName: 'Ana Paula',
        timestamp: new Date('2024-01-08T14:15:00'),
        read: true,
      },
      {
        id: 'm13',
        contactId: '2',
        content: 'Precisamos de pelo menos 15x8m. Inauguração prevista para março. É viável?',
        sender: 'contact',
        senderName: 'Maria Santos',
        timestamp: new Date('2024-01-08T14:30:00'),
        read: true,
      },
      {
        id: 'm14',
        contactId: '2',
        content: 'É possível sim! Temos uma equipe que pode priorizar o projeto. Enviei proposta técnica por email. Aguardo retorno!',
        sender: 'user',
        senderName: 'Ana Paula',
        timestamp: new Date('2024-01-21T10:00:00'),
        read: true,
      },
      {
        id: 'm15',
        contactId: '2',
        content: 'Recebi! Estou analisando com a diretoria. Volto até sexta.',
        sender: 'contact',
        senderName: 'Maria Santos',
        timestamp: new Date('2024-01-21T16:00:00'),
        read: false,
      },
    ],
    lastMessage: {
      id: 'm15',
      contactId: '2',
      content: 'Recebi! Estou analisando com a diretoria. Volto até sexta.',
      sender: 'contact',
      senderName: 'Maria Santos',
      timestamp: new Date('2024-01-21T16:00:00'),
      read: false,
    },
  },
  {
    id: '3',
    contactId: '5',
    contact: contacts[4],
    status: 'active',
    unreadCount: 0,
    messages: [
      {
        id: 'm16',
        contactId: '5',
        content: 'Oi, vi vocês no Facebook. Quanto custa uma piscina simples?',
        sender: 'contact',
        senderName: 'Ricardo Souza',
        timestamp: new Date('2024-01-20T11:00:00'),
        read: true,
      },
      {
        id: 'm17',
        contactId: '5',
        content: '[IA] Novo lead via Facebook. Perfil: interesse inicial, necessita qualificação. Sugestão: perguntar sobre tamanho e localização.',
        sender: 'ai',
        senderName: 'Clium IA',
        timestamp: new Date('2024-01-20T11:01:00'),
        read: true,
      },
      {
        id: 'm18',
        contactId: '5',
        content: 'Olá Ricardo! Bem-vindo! Uma piscina simples de 6x3m fica a partir de R$ 25.000. Você está em qual cidade?',
        sender: 'user',
        senderName: 'Roberto Lima',
        timestamp: new Date('2024-01-20T11:15:00'),
        read: true,
      },
      {
        id: 'm19',
        contactId: '5',
        content: 'Estou em São Paulo, zona sul. Preciso pensar no orçamento ainda.',
        sender: 'contact',
        senderName: 'Ricardo Souza',
        timestamp: new Date('2024-01-22T08:00:00'),
        read: true,
      },
      {
        id: 'm20',
        contactId: '5',
        content: 'Sem problemas! Temos condições especiais de pagamento. Quando quiser, é só chamar!',
        sender: 'user',
        senderName: 'Roberto Lima',
        timestamp: new Date('2024-01-22T08:30:00'),
        read: true,
      },
    ],
    lastMessage: {
      id: 'm20',
      contactId: '5',
      content: 'Sem problemas! Temos condições especiais de pagamento.',
      sender: 'user',
      senderName: 'Roberto Lima',
      timestamp: new Date('2024-01-22T08:30:00'),
      read: true,
    },
  },
  {
    id: '4',
    contactId: '9',
    contact: contacts[8],
    status: 'active',
    unreadCount: 1,
    messages: [
      {
        id: 'm21',
        contactId: '9',
        content: 'Boa tarde, sou da Ferreira Engenharia. Estamos construindo um centro esportivo e precisamos de uma piscina semi-olímpica.',
        sender: 'contact',
        senderName: 'Marcos Ferreira',
        timestamp: new Date('2024-01-09T15:00:00'),
        read: true,
      },
      {
        id: 'm22',
        contactId: '9',
        content: '[IA] OPORTUNIDADE PREMIUM: Projeto de piscina semi-olímpica. Valor estimado: R$ 200k-300k. Ação imediata recomendada.',
        sender: 'ai',
        senderName: 'Clium IA',
        timestamp: new Date('2024-01-09T15:01:00'),
        read: true,
      },
      {
        id: 'm23',
        contactId: '9',
        content: 'Marcos, excelente projeto! Sou Ana Paula, especialista em projetos de grande porte. Temos expertise em piscinas olímpicas e semi-olímpicas. Podemos agendar uma reunião técnica?',
        sender: 'user',
        senderName: 'Ana Paula',
        timestamp: new Date('2024-01-09T15:30:00'),
        read: true,
      },
      {
        id: 'm24',
        contactId: '9',
        content: 'Perfeito! Podem vir na obra terça às 10h para ver o espaço?',
        sender: 'contact',
        senderName: 'Marcos Ferreira',
        timestamp: new Date('2024-01-09T16:00:00'),
        read: true,
      },
      {
        id: 'm25',
        contactId: '9',
        content: 'Ana, a proposta ficou muito boa! Vamos fechar. Só preciso dos dados para contrato.',
        sender: 'contact',
        senderName: 'Marcos Ferreira',
        timestamp: new Date('2024-01-22T14:00:00'),
        read: false,
      },
    ],
    lastMessage: {
      id: 'm25',
      contactId: '9',
      content: 'Ana, a proposta ficou muito boa! Vamos fechar. Só preciso dos dados para contrato.',
      sender: 'contact',
      senderName: 'Marcos Ferreira',
      timestamp: new Date('2024-01-22T14:00:00'),
      read: false,
    },
  },
];

// Atividades
export const activities: Activity[] = [
  {
    id: 'a1',
    contactId: '1',
    type: 'meeting',
    title: 'Visita técnica - João Mendes',
    description: 'Medição do terreno e apresentação de modelos',
    date: new Date('2024-01-11T14:00:00'),
    completed: true,
    assignedTo: '1',
  },
  {
    id: 'a2',
    contactId: '2',
    type: 'email',
    title: 'Enviar proposta - Hotel Beira Mar',
    description: 'Proposta técnica para piscina comercial 15x8m',
    date: new Date('2024-01-21T10:00:00'),
    completed: true,
    assignedTo: '2',
  },
  {
    id: 'a3',
    contactId: '9',
    type: 'meeting',
    title: 'Reunião técnica - Centro Esportivo',
    description: 'Visita à obra do centro esportivo',
    date: new Date('2024-01-10T10:00:00'),
    completed: true,
    assignedTo: '2',
  },
  {
    id: 'a4',
    contactId: '1',
    type: 'call',
    title: 'Follow-up João Mendes',
    description: 'Verificar decisão sobre financiamento',
    date: new Date('2024-01-24T10:00:00'),
    completed: false,
    assignedTo: '1',
  },
  {
    id: 'a5',
    contactId: '2',
    type: 'task',
    title: 'Aguardar retorno Maria Santos',
    description: 'Diretoria analisando proposta',
    date: new Date('2024-01-26T09:00:00'),
    completed: false,
    assignedTo: '2',
  },
  {
    id: 'a6',
    contactId: '9',
    type: 'deal',
    title: 'Preparar contrato - Ferreira Engenharia',
    description: 'Cliente confirmou fechamento. Preparar documentação.',
    date: new Date('2024-01-23T09:00:00'),
    completed: false,
    assignedTo: '2',
  },
];

// Etapas do funil
export const funnelStages = [
  { id: 'lead', name: 'Lead', color: 'bg-muted' },
  { id: 'engaged', name: 'Engajado', color: 'bg-accent' },
  { id: 'qualified', name: 'Qualificado', color: 'bg-primary/70' },
  { id: 'opportunity', name: 'Oportunidade', color: 'bg-primary' },
  { id: 'won', name: 'Ganho', color: 'bg-success' },
  { id: 'lost', name: 'Perdido', color: 'bg-destructive' },
];

// Tags disponíveis
export const availableTags = [
  { id: '1', name: 'Piscina', color: 'bg-primary' },
  { id: '2', name: 'Residencial', color: 'bg-success' },
  { id: '3', name: 'Comercial', color: 'bg-accent' },
  { id: '4', name: 'Alto Valor', color: 'bg-warning' },
  { id: '5', name: 'Urgente', color: 'bg-destructive' },
  { id: '6', name: 'Premium', color: 'bg-primary' },
  { id: '7', name: 'Follow-up', color: 'bg-muted-foreground' },
  { id: '8', name: 'Orçamento', color: 'bg-chart-orange' },
];
