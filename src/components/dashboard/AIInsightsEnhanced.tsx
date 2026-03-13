import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, AlertTriangle, TrendingUp, Users, Target, Clock, ChevronRight, Loader2, CheckCircle2, XCircle, ArrowUpRight, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Insight {
  type: 'alert' | 'suggestion' | 'comparison' | 'success';
  title: string;
  description: string;
  icon: React.ElementType;
  priority: 'high' | 'medium' | 'low';
  action?: string;
  conversationId?: string;
  contactName?: string;
  link?: string;
}

const analysisSteps = [
  'Analisando funil de vendas...',
  'Calculando métricas de conversão...',
  'Avaliando performance da equipe...',
  'Identificando gargalos...',
  'Comparando com metas...',
  'Gerando recomendações...',
];

const mockInsights: Insight[] = [
  {
    type: 'alert',
    title: 'Gargalo crítico: Qualificados → Oportunidades',
    description: 'Taxa de conversão de 43% está 18% abaixo da média do mercado. Principais causas: tempo de resposta elevado (15min média) e falta de follow-up em 35% dos leads qualificados. Recomendação: implementar automação de follow-up e redistribuir leads de Roberto Lima.',
    icon: AlertTriangle,
    priority: 'high',
    action: 'Ver leads sem follow-up',
    link: '/funil',
  },
  {
    type: 'success',
    title: 'Marcos Ferreira prestes a fechar R$ 250.000',
    description: 'Lead de alto valor (piscina semi-olímpica) confirmou interesse. Ana Paula está conduzindo bem a negociação. Próximo passo: preparar contrato para assinatura.',
    icon: CheckCircle2,
    priority: 'high',
    action: 'Ver conversa',
    conversationId: '4',
    contactName: 'Marcos Ferreira',
  },
  {
    type: 'comparison',
    title: 'Carlos Silva: Top Performer',
    description: 'Conversão 32% vs média 25%. Diferenciais identificados: responde em 8min (vs 15min média), faz 2.3x mais follow-ups por lead, usa abordagem consultiva focando em aquecimento solar como diferencial. Recomendação: replicar práticas para a equipe.',
    icon: Users,
    priority: 'medium',
    action: 'Ver métricas de Carlos',
    link: '/atividades',
    contactName: 'Carlos Silva',
  },
  {
    type: 'alert',
    title: 'Roberto Lima precisa de atenção imediata',
    description: 'Tempo de resposta de 25min está 67% acima da média e impactando diretamente a conversão (22% vs 25% média). 3 leads em risco de perda por falta de follow-up. Sugestão: coaching ou redistribuição de leads.',
    icon: Clock,
    priority: 'high',
    action: 'Ver leads em risco',
    link: '/funil',
    contactName: 'Roberto Lima',
  },
  {
    type: 'suggestion',
    title: 'Meta de receita em risco moderado',
    description: 'Atual: 58% (R$ 87.200 de R$ 150.000) com 40% do tempo restante. Para atingir a meta, é necessário aumentar vendas em R$ 5.233/dia. Pipeline atual tem R$ 189.500 em oportunidades - se converter 35%, atinge a meta.',
    icon: Target,
    priority: 'medium',
    action: 'Ver pipeline',
    link: '/funil',
  },
  {
    type: 'suggestion',
    title: 'João Mendes: follow-up necessário',
    description: 'Lead com oportunidade de R$ 45.000 aguardando decisão de financiamento. Última interação há 2 dias. Sugestão: ligar hoje para esclarecer dúvidas e facilitar fechamento.',
    icon: TrendingUp,
    priority: 'medium',
    action: 'Ver conversa',
    conversationId: '1',
    contactName: 'João Mendes',
  },
];

export function AIInsightsEnhanced() {
  const navigate = useNavigate();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [insights, setInsights] = useState<Insight[] | null>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setCurrentStep(0);
    setInsights(null);
  };

  useEffect(() => {
    if (isAnalyzing && currentStep < analysisSteps.length) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 600);
      return () => clearTimeout(timer);
    } else if (isAnalyzing && currentStep >= analysisSteps.length) {
      setTimeout(() => {
        setInsights(mockInsights);
        setIsAnalyzing(false);
      }, 400);
    }
  }, [isAnalyzing, currentStep]);

  const getPriorityColor = (priority: 'high' | 'medium' | 'low') => {
    switch (priority) {
      case 'high': return 'border-l-destructive bg-destructive/5';
      case 'medium': return 'border-l-warning bg-warning/5';
      case 'low': return 'border-l-success bg-success/5';
    }
  };

  const getTypeIcon = (type: string, priority: string) => {
    if (type === 'success') return 'text-success';
    if (priority === 'high') return 'text-destructive';
    if (priority === 'medium') return 'text-warning';
    return 'text-success';
  };

  const handleActionClick = (insight: Insight, e: React.MouseEvent) => {
    e.stopPropagation();
    if (insight.conversationId) {
      navigate(`/inbox?conversation=${insight.conversationId}`);
    } else if (insight.link) {
      navigate(insight.link);
    }
  };

  return (
    <div className="chart-container animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Copiloto IA</h3>
            <p className="text-sm text-muted-foreground">Análise inteligente em tempo real</p>
          </div>
        </div>
        <button
          onClick={handleAnalyze}
          disabled={isAnalyzing}
          className="ai-button flex items-center gap-2"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Analisando...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Rodar análise com IA</span>
            </>
          )}
        </button>
      </div>

      {/* Analysis Progress */}
      {isAnalyzing && (
        <div className="space-y-3 mb-6 p-4 rounded-lg bg-primary/5 border border-primary/20">
          {analysisSteps.map((step, index) => (
            <div key={index} className={cn(
              'flex items-center gap-3 transition-all duration-300',
              index > currentStep && 'opacity-30'
            )}>
              {index < currentStep ? (
                <CheckCircle2 className="w-4 h-4 text-success" />
              ) : index === currentStep ? (
                <Loader2 className="w-4 h-4 text-primary animate-spin" />
              ) : (
                <Circle className="w-4 h-4 text-muted-foreground" />
              )}
              <span className={cn(
                'text-sm',
                index <= currentStep ? 'text-foreground' : 'text-muted-foreground'
              )}>
                {step}
              </span>
            </div>
          ))}
        </div>
      )}

      {insights ? (
        <div className="space-y-3">
          {/* Executive Summary */}
          <div className="p-4 rounded-lg bg-primary/5 border border-primary/20 mb-4">
            <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              Resumo Executivo
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Funil operando com eficiência de <span className="font-semibold text-foreground">72%</span>. 
              Principal gargalo identificado na etapa de qualificação com <span className="text-destructive font-semibold">-18% vs benchmark</span>. 
              Pipeline atual de <span className="text-success font-semibold">R$ 189.500</span> em oportunidades, 
              com destaque para negociação de R$ 250k próxima do fechamento com{' '}
              <button 
                onClick={() => navigate('/inbox?conversation=4')}
                className="text-primary font-semibold hover:underline cursor-pointer"
              >
                Marcos Ferreira
              </button>. 
              <span className="font-semibold text-foreground"> Carlos Silva</span> lidera performance com práticas replicáveis. 
              <span className="text-warning font-semibold"> Roberto Lima</span> requer atenção imediata.
            </p>
          </div>

          {/* Insights */}
          {insights.map((insight, index) => (
            <div
              key={index}
              className={cn(
                'p-4 rounded-lg border-l-4 cursor-pointer transition-all hover:shadow-md',
                getPriorityColor(insight.priority),
                expandedIndex === index && 'ring-1 ring-primary/20'
              )}
              onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <insight.icon className={cn(
                    'w-5 h-5 flex-shrink-0 mt-0.5',
                    getTypeIcon(insight.type, insight.priority)
                  )} />
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">
                      {insight.conversationId ? (
                        <>
                          {insight.title.split(insight.contactName || '').map((part, i, arr) => (
                            <span key={i}>
                              {part}
                              {i < arr.length - 1 && insight.contactName && (
                                <button
                                  onClick={(e) => handleActionClick(insight, e)}
                                  className="text-primary hover:underline"
                                >
                                  {insight.contactName}
                                </button>
                              )}
                            </span>
                          ))}
                        </>
                      ) : (
                        insight.title
                      )}
                    </h4>
                    {expandedIndex === index && (
                      <div className="animate-fade-in">
                        <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                          {insight.description}
                        </p>
                        {insight.action && (
                          <button 
                            onClick={(e) => handleActionClick(insight, e)}
                            className={cn(
                              "mt-3 flex items-center gap-1 text-sm font-medium hover:underline",
                              (insight.conversationId || insight.link) ? "text-primary" : "text-muted-foreground cursor-default"
                            )}
                          >
                            {insight.action}
                            {(insight.conversationId || insight.link) && <ArrowUpRight className="w-3.5 h-3.5" />}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                <ChevronRight className={cn(
                  'w-5 h-5 text-muted-foreground transition-transform flex-shrink-0',
                  expandedIndex === index && 'rotate-90'
                )} />
              </div>
            </div>
          ))}

          {/* Action Summary */}
          <div className="mt-6 p-4 rounded-lg bg-success/5 border border-success/20">
            <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-success" />
              Ações Prioritárias Hoje
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-destructive" />
                Redistribuir 3 leads de Roberto Lima para Carlos Silva
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-warning" />
                <span>
                  Follow-up com{' '}
                  <button 
                    onClick={() => navigate('/inbox?conversation=1')}
                    className="text-primary hover:underline"
                  >
                    João Mendes
                  </button>
                  {' '}sobre financiamento
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-success" />
                <span>
                  Preparar contrato{' '}
                  <button 
                    onClick={() => navigate('/inbox?conversation=4')}
                    className="text-primary hover:underline"
                  >
                    Ferreira Engenharia
                  </button>
                  {' '}(R$ 250k)
                </span>
              </li>
            </ul>
          </div>
        </div>
      ) : !isAnalyzing && (
        <div className="text-center py-12 text-muted-foreground">
          <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p className="text-sm">Clique em "Rodar análise com IA" para obter insights personalizados</p>
          <p className="text-xs mt-2">A IA analisa funil, metas, equipe e gargalos para gerar recomendações práticas</p>
        </div>
      )}
    </div>
  );
}
