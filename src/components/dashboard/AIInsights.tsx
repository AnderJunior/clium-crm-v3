import { useState } from 'react';
import { Sparkles, AlertTriangle, TrendingUp, Users, Target, Clock, ChevronRight, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Insight {
  type: 'alert' | 'suggestion' | 'comparison';
  title: string;
  description: string;
  icon: React.ElementType;
  priority: 'high' | 'medium' | 'low';
}

const mockInsights: Insight[] = [
  {
    type: 'alert',
    title: 'Gargalo identificado na qualificação',
    description: 'Taxa de conversão de 54% entre Engajados → Qualificados está 12% abaixo da média. Recomendação: revisar critérios de qualificação ou aumentar follow-ups.',
    icon: AlertTriangle,
    priority: 'high',
  },
  {
    type: 'comparison',
    title: 'Carlos Silva lidera com margem significativa',
    description: 'Conversão 32% vs média de 25%. Diferencial: responde em 8min (média 15min) e faz 2x mais follow-ups por lead.',
    icon: Users,
    priority: 'medium',
  },
  {
    type: 'suggestion',
    title: 'Meta em risco moderado',
    description: 'Atual: 58% da meta com 40% do tempo. Ritmo necessário: aumentar vendas em 15% para atingir objetivo.',
    icon: Target,
    priority: 'medium',
  },
  {
    type: 'alert',
    title: 'Roberto Lima precisa de atenção',
    description: 'Tempo de resposta de 25min está impactando conversão (22% vs média 25%). Sugestão: redistribuir leads ou coaching.',
    icon: Clock,
    priority: 'high',
  },
];

export function AIInsights() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [insights, setInsights] = useState<Insight[] | null>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    // Simular análise da IA
    setTimeout(() => {
      setInsights(mockInsights);
      setIsAnalyzing(false);
    }, 2000);
  };

  const getPriorityColor = (priority: 'high' | 'medium' | 'low') => {
    switch (priority) {
      case 'high': return 'border-l-destructive bg-destructive/5';
      case 'medium': return 'border-l-warning bg-warning/5';
      case 'low': return 'border-l-success bg-success/5';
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
            <p className="text-sm text-muted-foreground">Análise inteligente do seu negócio</p>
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

      {insights ? (
        <div className="space-y-3">
          <div className="p-4 rounded-lg bg-primary/5 border border-primary/20 mb-4">
            <h4 className="font-medium text-foreground mb-2">📊 Resumo Executivo</h4>
            <p className="text-sm text-muted-foreground">
              Funil operando com eficiência de 72%. Principais oportunidades: reduzir tempo de resposta e focar no gargalo de qualificação. 
              Top performer (Carlos) demonstra padrão replicável de sucesso.
            </p>
          </div>

          {insights.map((insight, index) => (
            <div
              key={index}
              className={cn(
                'p-4 rounded-lg border-l-4 cursor-pointer transition-all',
                getPriorityColor(insight.priority),
                expandedIndex === index && 'ring-1 ring-primary/20'
              )}
              onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <insight.icon className={cn(
                    'w-5 h-5 flex-shrink-0 mt-0.5',
                    insight.priority === 'high' && 'text-destructive',
                    insight.priority === 'medium' && 'text-warning',
                    insight.priority === 'low' && 'text-success'
                  )} />
                  <div>
                    <h4 className="font-medium text-foreground">{insight.title}</h4>
                    {expandedIndex === index && (
                      <p className="text-sm text-muted-foreground mt-2 animate-fade-in">
                        {insight.description}
                      </p>
                    )}
                  </div>
                </div>
                <ChevronRight className={cn(
                  'w-5 h-5 text-muted-foreground transition-transform',
                  expandedIndex === index && 'rotate-90'
                )} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-muted-foreground">
          <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p className="text-sm">Clique em "Rodar análise com IA" para obter insights personalizados</p>
        </div>
      )}
    </div>
  );
}
