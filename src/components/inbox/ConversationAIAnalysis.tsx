import { useState } from 'react';
import { Sparkles, Loader2, Target, TrendingUp, AlertTriangle, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Conversation } from '@/data/mockData';
import { Button } from '@/components/ui/button';

interface ConversationAIAnalysisProps {
  conversation: Conversation;
}

interface SalesTechnique {
  name: string;
  status: 'applied' | 'missing' | 'opportunity';
  description: string;
}

interface AIAnalysis {
  summary: string;
  leadScore: number;
  techniques: SalesTechnique[];
  recommendations: string[];
  nextSteps: string[];
}

const mockAnalyses: Record<string, AIAnalysis> = {
  '1': {
    summary: 'Lead qualificado com alto potencial de fechamento. João demonstrou interesse genuíno, tem terreno pronto e perguntou sobre financiamento - sinal claro de intenção de compra.',
    leadScore: 85,
    techniques: [
      { name: 'Rapport', status: 'applied', description: 'Vendedor se apresentou de forma pessoal e acolhedora' },
      { name: 'Perguntas de qualificação', status: 'applied', description: 'Identificou tamanho desejado e situação do terreno' },
      { name: 'Ancoragem de valor', status: 'applied', description: 'Mencionou aquecimento solar como diferencial de longo prazo' },
      { name: 'Urgência', status: 'missing', description: 'Não criou senso de urgência ou escassez' },
      { name: 'Prova social', status: 'opportunity', description: 'Poderia mencionar outros projetos na região' },
    ],
    recommendations: [
      'Enviar cases de sucesso de clientes similares para compartilhar com a esposa',
      'Criar senso de urgência: mencionar aumento de preços ou agenda limitada',
      'Oferecer bônus para fechamento rápido (ex: limpeza grátis por 1 ano)',
    ],
    nextSteps: [
      'Ligar em 48h se não houver retorno',
      'Enviar simulação de financiamento detalhada',
      'Agendar call com esposa se necessário',
    ],
  },
  '2': {
    summary: 'Oportunidade comercial de alto valor aguardando aprovação da diretoria. Timing é crítico devido à urgência do projeto.',
    leadScore: 78,
    techniques: [
      { name: 'Qualificação rápida', status: 'applied', description: 'Identificou urgência e tamanho do projeto' },
      { name: 'Demonstração de expertise', status: 'applied', description: 'Mencionou equipe especializada' },
      { name: 'Follow-up proativo', status: 'applied', description: 'Enviou proposta técnica por email' },
      { name: 'Múltiplos stakeholders', status: 'missing', description: 'Não mapeou outros decisores além de Maria' },
      { name: 'Diferenciação competitiva', status: 'opportunity', description: 'Destacar vantagens vs concorrência' },
    ],
    recommendations: [
      'Perguntar quem mais participa da decisão na diretoria',
      'Preparar apresentação executiva para múltiplos decisores',
      'Oferecer garantia estendida como diferencial competitivo',
    ],
    nextSteps: [
      'Aguardar retorno até sexta conforme combinado',
      'Se não retornar, ligar segunda pela manhã',
      'Ter contraproposta pronta caso peçam desconto',
    ],
  },
  '3': {
    summary: 'Lead em fase inicial de consideração. Precisa de nurturing e educação sobre valor antes de avançar.',
    leadScore: 45,
    techniques: [
      { name: 'Resposta rápida', status: 'applied', description: 'Respondeu prontamente ao primeiro contato' },
      { name: 'Âncora de preço', status: 'applied', description: 'Deu referência de valor inicial' },
      { name: 'Descoberta de necessidades', status: 'missing', description: 'Não explorou motivação da compra' },
      { name: 'Construção de valor', status: 'missing', description: 'Apenas mencionou preço, não benefícios' },
      { name: 'Agendamento de próximo passo', status: 'opportunity', description: 'Deveria ter proposto visita ou call' },
    ],
    recommendations: [
      'Perguntar sobre a motivação: família, lazer, valorização do imóvel',
      'Enviar conteúdo educativo sobre tipos de piscina',
      'Propor visita técnica gratuita para criar compromisso',
    ],
    nextSteps: [
      'Enviar WhatsApp com conteúdo de valor em 3 dias',
      'Perguntar sobre prazo desejado para o projeto',
      'Oferecer simulação sem compromisso',
    ],
  },
  '4': {
    summary: 'FECHAMENTO IMINENTE! Cliente confirmou intenção de fechar. Prioridade máxima para envio de contrato.',
    leadScore: 95,
    techniques: [
      { name: 'Resposta premium', status: 'applied', description: 'Tratamento VIP desde o primeiro contato' },
      { name: 'Visita técnica', status: 'applied', description: 'Visita presencial agregou valor' },
      { name: 'Proposta competitiva', status: 'applied', description: 'Proposta foi bem recebida' },
      { name: 'Senso de urgência', status: 'opportunity', description: 'Poderia ter criado prazo para proposta' },
      { name: 'Upsell', status: 'opportunity', description: 'Momento ideal para oferecer adicionais' },
    ],
    recommendations: [
      'Responder IMEDIATAMENTE com dados do contrato',
      'Incluir opções de upsell no contrato (aquecimento, iluminação)',
      'Oferecer condição especial para assinatura em 48h',
    ],
    nextSteps: [
      'Enviar contrato em até 1 hora',
      'Ligar para confirmar recebimento',
      'Agendar assinatura presencial ou digital',
    ],
  },
};

export function ConversationAIAnalysis({ conversation }: ConversationAIAnalysisProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [isExpanded, setIsExpanded] = useState(true);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setAnalysis(mockAnalyses[conversation.id] || mockAnalyses['1']);
      setIsAnalyzing(false);
    }, 1500);
  };

  const getStatusIcon = (status: SalesTechnique['status']) => {
    switch (status) {
      case 'applied': return <CheckCircle2 className="w-4 h-4 text-success" />;
      case 'missing': return <AlertTriangle className="w-4 h-4 text-destructive" />;
      case 'opportunity': return <Target className="w-4 h-4 text-warning" />;
    }
  };

  const getStatusColor = (status: SalesTechnique['status']) => {
    switch (status) {
      case 'applied': return 'bg-success/10 border-success/20';
      case 'missing': return 'bg-destructive/10 border-destructive/20';
      case 'opportunity': return 'bg-warning/10 border-warning/20';
    }
  };

  if (!analysis) {
    return (
      <div className="p-4 border-t border-border bg-card">
        <Button
          onClick={handleAnalyze}
          disabled={isAnalyzing}
          className="w-full ai-button"
          variant="outline"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Analisando conversa...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Analisar técnicas de vendas com IA
            </>
          )}
        </Button>
      </div>
    );
  }

  return (
    <div className="border-t border-border bg-card">
      <div 
        className="p-4 flex items-center justify-between cursor-pointer hover:bg-secondary/50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-primary/10">
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
          <span className="font-medium text-foreground">Análise de Vendas IA</span>
          <span className={cn(
            'px-2 py-0.5 rounded-full text-xs font-medium',
            analysis.leadScore >= 80 ? 'bg-success/10 text-success' :
            analysis.leadScore >= 60 ? 'bg-warning/10 text-warning' :
            'bg-muted text-muted-foreground'
          )}>
            Score: {analysis.leadScore}%
          </span>
        </div>
        {isExpanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
      </div>

      {isExpanded && (
        <div className="px-4 pb-4 space-y-4 animate-fade-in">
          {/* Summary */}
          <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
            <p className="text-sm text-foreground leading-relaxed">{analysis.summary}</p>
          </div>

          {/* Techniques */}
          <div>
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
              Técnicas de Vendas
            </h4>
            <div className="space-y-2">
              {analysis.techniques.map((technique, index) => (
                <div 
                  key={index}
                  className={cn(
                    'p-2 rounded-lg border',
                    getStatusColor(technique.status)
                  )}
                >
                  <div className="flex items-center gap-2">
                    {getStatusIcon(technique.status)}
                    <span className="text-sm font-medium text-foreground">{technique.name}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 ml-6">{technique.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div>
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              Recomendações
            </h4>
            <ul className="space-y-1.5">
              {analysis.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  {rec}
                </li>
              ))}
            </ul>
          </div>

          {/* Next Steps */}
          <div>
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2 flex items-center gap-1">
              <Target className="w-3.5 h-3.5" />
              Próximos Passos
            </h4>
            <ul className="space-y-1.5">
              {analysis.nextSteps.map((step, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-foreground">
                  <span className="text-xs font-bold text-primary">{index + 1}.</span>
                  {step}
                </li>
              ))}
            </ul>
          </div>

          <Button
            onClick={handleAnalyze}
            variant="outline"
            size="sm"
            className="w-full"
          >
            <Sparkles className="w-3.5 h-3.5 mr-1" />
            Reanalisar
          </Button>
        </div>
      )}
    </div>
  );
}
