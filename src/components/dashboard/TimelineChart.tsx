import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { name: 'Sem 1', leads: 120, interessados: 89, qualificados: 24, proposta: 18, negociacao: 12, vendas: 8 },
  { name: 'Sem 2', leads: 145, interessados: 112, qualificados: 32, proposta: 24, negociacao: 16, vendas: 12 },
  { name: 'Sem 3', leads: 168, interessados: 128, qualificados: 38, proposta: 28, negociacao: 20, vendas: 15 },
  { name: 'Sem 4', leads: 195, interessados: 152, qualificados: 45, proposta: 34, negociacao: 26, vendas: 19 },
  { name: 'Sem 5', leads: 210, interessados: 165, qualificados: 48, proposta: 38, negociacao: 30, vendas: 22 },
  { name: 'Sem 6', leads: 247, interessados: 183, qualificados: 52, proposta: 42, negociacao: 35, vendas: 25 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-lg p-4">
        <p className="font-medium text-foreground mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
              <span className="text-muted-foreground">{entry.name}</span>
            </div>
            <span className="font-medium text-foreground">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function TimelineChart() {
  return (
    <div className="chart-container animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Evolução do Funil</h3>
          <p className="text-sm text-muted-foreground">Últimas 6 semanas</p>
        </div>
      </div>
      
      <div className="h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--chart-gray))" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(var(--chart-gray))" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorInteressados" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--chart-orange))" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(var(--chart-orange))" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorQualificados" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--chart-green))" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(var(--chart-green))" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorProposta" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--chart-blue))" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(var(--chart-blue))" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorNegociacao" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--chart-yellow))" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(var(--chart-yellow))" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorVendas" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--success))" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(var(--success))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              formatter={(value) => <span className="text-sm text-foreground">{value}</span>}
            />
            <Area
              type="monotone"
              dataKey="leads"
              name="Leads Totais"
              stroke="hsl(var(--chart-gray))"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorLeads)"
            />
            <Area
              type="monotone"
              dataKey="interessados"
              name="Interessados"
              stroke="hsl(var(--chart-orange))"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorInteressados)"
            />
            <Area
              type="monotone"
              dataKey="qualificados"
              name="Qualificados"
              stroke="hsl(var(--chart-green))"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorQualificados)"
            />
            <Area
              type="monotone"
              dataKey="proposta"
              name="Proposta"
              stroke="hsl(var(--chart-blue))"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorProposta)"
            />
            <Area
              type="monotone"
              dataKey="negociacao"
              name="Negociação"
              stroke="hsl(var(--chart-yellow))"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorNegociacao)"
            />
            <Area
              type="monotone"
              dataKey="vendas"
              name="Vendas"
              stroke="hsl(var(--success))"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorVendas)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
