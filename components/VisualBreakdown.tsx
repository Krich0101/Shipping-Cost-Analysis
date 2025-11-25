import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, PieChart as PieIcon } from 'lucide-react';
import { BoothOption, GlobalAssumptions } from '../types';

interface VisualBreakdownProps {
  options: BoothOption[];
  assumptions: GlobalAssumptions;
}

const COLORS = {
  Purchase: '#3b82f6',
  Shipping: '#f97316',
  Labor: '#a855f7',
  Storage: '#10b981'
};

const PIE_COLORS = [COLORS.Purchase, COLORS.Shipping, COLORS.Labor, COLORS.Storage];

export const VisualBreakdown: React.FC<VisualBreakdownProps> = ({ options, assumptions }) => {
  
  // Calculate full data for Bar Chart
  const chartData = options.map(opt => {
    const annualLabor = opt.laborPeople * assumptions.laborRate * assumptions.setupHours * assumptions.eventsPerYear;
    const annualShipping = opt.shippingPerEvent * assumptions.eventsPerYear;
    const annualStorage = opt.monthlyStorage * 12;
    const total = opt.priceOneTime + annualShipping + annualLabor + annualStorage;
    
    return {
      name: opt.option,
      Purchase: opt.priceOneTime,
      Shipping: annualShipping,
      Labor: annualLabor,
      Storage: annualStorage,
      Total: total
    };
  });

  // Find cheapest option for Pie Chart
  const minOption = chartData.reduce((prev, curr) => prev.Total < curr.Total ? prev : curr, chartData[0]);

  const pieData = [
    { name: 'Purchase', value: minOption.Purchase },
    { name: 'Shipping', value: minOption.Shipping },
    { name: 'Labor', value: minOption.Labor },
    { name: 'Storage', value: minOption.Storage },
  ].filter(d => d.value > 0);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const total = payload.reduce((acc: number, p: any) => acc + (p.value || 0), 0);
      return (
        <div className="bg-white p-3 shadow-xl rounded-lg border border-slate-100 text-sm z-50">
          <p className="font-bold text-slate-800 mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color || entry.payload.fill }} />
              <span className="text-slate-500 w-20">{entry.name}:</span>
              <span className="font-mono font-medium text-slate-700">
                ${new Intl.NumberFormat().format(entry.value)}
              </span>
            </div>
          ))}
          {!label && (
             <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: payload[0].fill }} />
              <span className="text-slate-500 w-20">{payload[0].name}:</span>
              <span className="font-mono font-medium text-slate-700">
                ${new Intl.NumberFormat().format(payload[0].value)}
              </span>
            </div>
          )}
          {label && (
            <div className="border-t border-slate-100 mt-2 pt-2 flex justify-between items-center">
              <span className="font-bold text-slate-600">Total:</span>
              <span className="font-bold text-blue-600 font-mono">${new Intl.NumberFormat().format(total)}</span>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-full">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Bar Chart Section */}
        <div className="h-[320px] flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h3 className="text-md font-bold text-slate-800">Total Year 1 Cost Comparison</h3>
          </div>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 10, right: 10, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis 
                  dataKey="name" 
                  tick={{ fill: '#64748b', fontSize: 11 }} 
                  axisLine={{ stroke: '#cbd5e1' }}
                  tickLine={false}
                  interval={0}
                />
                <YAxis 
                  tick={{ fill: '#64748b', fontSize: 11 }} 
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value) => `$${value / 1000}k`}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f1f5f9', opacity: 0.4 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="Purchase" stackId="a" fill={COLORS.Purchase} radius={[0, 0, 0, 0]} />
                <Bar dataKey="Shipping" stackId="a" fill={COLORS.Shipping} />
                <Bar dataKey="Labor" stackId="a" fill={COLORS.Labor} />
                <Bar dataKey="Storage" stackId="a" fill={COLORS.Storage} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart Section */}
        <div className="h-[320px] flex flex-col border-t md:border-t-0 md:border-l border-slate-100 pt-6 md:pt-0 md:pl-6">
          <div className="flex items-center gap-2 mb-2">
            <PieIcon className="w-5 h-5 text-emerald-600" />
            <div>
              <h3 className="text-md font-bold text-slate-800">Best Option Breakdown</h3>
              <p className="text-xs text-slate-500 font-medium">{minOption.name}</p>
            </div>
          </div>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{ fontSize: '12px' }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
};