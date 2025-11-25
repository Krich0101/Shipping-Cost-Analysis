import React from 'react';
import { Lightbulb, Info, AlertTriangle } from 'lucide-react';
import { BoothOption, GlobalAssumptions } from '../types';

interface InsightsPanelProps {
  options: BoothOption[];
  assumptions: GlobalAssumptions;
}

export const InsightsPanel: React.FC<InsightsPanelProps> = ({ options, assumptions }) => {
  const fmt = (num: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(num);

  // Calculate comparisons
  const opt1 = options[0];
  const opt2 = options[1];

  const opt1AnnualShipping = opt1.shippingPerEvent * assumptions.eventsPerYear;
  const opt2AnnualShipping = opt2.shippingPerEvent * assumptions.eventsPerYear;
  const shippingSavings = opt2AnnualShipping - opt1AnnualShipping;

  const opt1Total = opt1.priceOneTime + opt1AnnualShipping + (opt1.laborPeople * assumptions.laborRate * assumptions.setupHours * assumptions.eventsPerYear) + (opt1.monthlyStorage * 12);
  const opt2Total = opt2.priceOneTime + opt2AnnualShipping + (opt2.laborPeople * assumptions.laborRate * assumptions.setupHours * assumptions.eventsPerYear) + (opt2.monthlyStorage * 12);
  
  const isOpt1Cheaper = opt1Total < opt2Total;
  const savings = Math.abs(opt1Total - opt2Total);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-full flex flex-col">
       <div className="flex items-center gap-2 mb-6">
        <Lightbulb className="w-5 h-5 text-amber-500" />
        <h3 className="text-lg font-bold text-slate-800">Decision Support</h3>
      </div>

      <div className="space-y-4 flex-1">
        
        {/* Main Recommendation */}
        <div className={`p-4 rounded-lg border ${isOpt1Cheaper ? 'bg-green-50 border-green-100' : 'bg-blue-50 border-blue-100'}`}>
          <h4 className={`font-bold text-sm mb-2 ${isOpt1Cheaper ? 'text-green-800' : 'text-blue-800'}`}>
            Financial Winner: {isOpt1Cheaper ? opt1.option : opt2.option}
          </h4>
          <p className={`text-sm ${isOpt1Cheaper ? 'text-green-700' : 'text-blue-700'}`}>
            Based on {assumptions.eventsPerYear} events/year, you save approximately <strong>{fmt(savings)}</strong> in the first year by choosing this option.
          </p>
        </div>

        {/* Shipping Insight */}
        <div className="p-4 bg-orange-50 border border-orange-100 rounded-lg flex gap-3">
          <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-orange-800 text-sm mb-1">Freight Logistics</h4>
            <p className="text-sm text-orange-700 leading-relaxed">
              Shipping savings account for a major difference. 
              The lighter option saves <strong>{fmt(Math.abs(shippingSavings))}</strong> annually in freight costs alone. 
              Consider the hidden liability of moving heavy crates.
            </p>
          </div>
        </div>

        {/* CAPEX vs OPEX */}
        <div className="p-4 bg-slate-50 border border-slate-100 rounded-lg flex gap-3">
          <Info className="w-5 h-5 text-slate-500 flex-shrink-0 mt-0.5" />
          <div>
             <h4 className="font-bold text-slate-800 text-sm mb-1">Accounting Treatment</h4>
             <p className="text-sm text-slate-600 leading-relaxed">
               <strong>{opt1.option}</strong> ({opt1.yearsOfLife}yr life) is typically Capitalized (CapEx).
               <br/>
               <strong>{opt2.option}</strong> is entirely Operational Expense (OpEx) immediately.
             </p>
          </div>
        </div>

      </div>
    </div>
  );
};