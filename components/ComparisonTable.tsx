import React from 'react';
import { HelpCircle, Truck, Warehouse, Users } from 'lucide-react';
import { BoothOption, GlobalAssumptions } from '../types';

interface ComparisonTableProps {
  options: BoothOption[];
  assumptions: GlobalAssumptions;
  onOptionChange: (id: number, field: keyof BoothOption, value: string | number) => void;
}

export const ComparisonTable: React.FC<ComparisonTableProps> = ({ options, assumptions, onOptionChange }) => {
  
  const fmt = (num: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(num);

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="p-5 font-semibold text-slate-700 text-sm">Option Details</th>
              <th className="p-5 font-semibold text-slate-700 text-sm text-right w-40">
                <div className="flex items-center justify-end gap-1">
                  Purchase Price
                </div>
                <div className="text-[10px] text-slate-400 font-normal uppercase mt-0.5">One-Time Asset</div>
              </th>
              <th className="p-5 font-semibold text-slate-700 text-sm text-right w-40">
                 <div className="flex items-center justify-end gap-1">
                  <Truck className="w-4 h-4 text-slate-400" />
                  Shipping
                </div>
                <div className="text-[10px] text-slate-400 font-normal uppercase mt-0.5">Per Event</div>
              </th>
              <th className="p-5 font-semibold text-slate-700 text-sm text-right w-40">
                <div className="flex items-center justify-end gap-1">
                  <Users className="w-4 h-4 text-slate-400" />
                  Labor Est.
                </div>
                 <div className="text-[10px] text-slate-400 font-normal uppercase mt-0.5">Per Event (Calc)</div>
              </th>
              <th className="p-5 font-semibold text-slate-700 text-sm text-right w-40">
                 <div className="flex items-center justify-end gap-1">
                  <Warehouse className="w-4 h-4 text-slate-400" />
                  Storage
                </div>
                <div className="text-[10px] text-slate-400 font-normal uppercase mt-0.5">Monthly Fee</div>
              </th>
               <th className="p-5 font-semibold text-slate-700 text-sm text-center w-24">
                Lifespan
                <div className="text-[10px] text-slate-400 font-normal uppercase mt-0.5">Years</div>
              </th>
              <th className="p-5 font-bold text-blue-900 text-sm text-right bg-blue-50/50 w-48 border-l border-blue-100">
                Total Year 1
                <div className="text-[10px] text-blue-500 font-normal uppercase mt-0.5">Includes OpEx</div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {options.map((row) => {
              const singleEventLabor = row.laborPeople * assumptions.laborRate * assumptions.setupHours;
              const annualLabor = singleEventLabor * assumptions.eventsPerYear;
              const annualShipping = row.shippingPerEvent * assumptions.eventsPerYear;
              const annualStorage = row.monthlyStorage * 12;
              const totalYear1Cost = Number(row.priceOneTime) + annualShipping + annualLabor + annualStorage;

              return (
                <tr key={row.id} className="group hover:bg-slate-50 transition-colors">
                  <td className="p-5">
                    <input 
                      type="text" 
                      value={row.option} 
                      onChange={(e) => onOptionChange(row.id, 'option', e.target.value)}
                      className="w-full bg-transparent font-bold text-slate-800 focus:outline-none focus:border-b-2 focus:border-blue-500 placeholder-slate-300 transition-all"
                      placeholder="Option Name"
                    />
                    <input
                      type="text"
                      value={row.note}
                      onChange={(e) => onOptionChange(row.id, 'note', e.target.value)}
                      className="w-full bg-transparent text-sm text-slate-500 mt-1 focus:outline-none focus:text-slate-700"
                      placeholder="Add a note..."
                    />
                  </td>
                  <td className="p-5 text-right">
                    <div className="relative">
                      <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                      <input 
                        type="number" 
                        value={row.priceOneTime} 
                        onChange={(e) => onOptionChange(row.id, 'priceOneTime', Number(e.target.value))}
                        className="w-32 text-right pl-6 pr-2 py-1 rounded border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all font-mono text-sm"
                      />
                    </div>
                  </td>
                  <td className="p-5 text-right">
                    <div className="relative">
                      <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                      <input 
                        type="number" 
                        value={row.shippingPerEvent} 
                        onChange={(e) => onOptionChange(row.id, 'shippingPerEvent', Number(e.target.value))}
                        className="w-32 text-right pl-6 pr-2 py-1 rounded border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all font-mono text-sm"
                      />
                    </div>
                  </td>
                  <td className="p-5 text-right">
                    <div className="text-sm font-medium text-slate-700">{fmt(singleEventLabor)}</div>
                    <div className="flex items-center justify-end gap-2 mt-1">
                      <span className="text-xs text-slate-400">Ppl:</span>
                      <input 
                        type="number" 
                        min="1"
                        value={row.laborPeople}
                        onChange={(e) => onOptionChange(row.id, 'laborPeople', Number(e.target.value))}
                        className="w-12 text-center text-xs p-0.5 border border-slate-200 rounded focus:border-blue-400 outline-none"
                      />
                    </div>
                  </td>
                  <td className="p-5 text-right">
                    <div className="relative">
                      <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                      <input 
                        type="number" 
                        value={row.monthlyStorage} 
                        onChange={(e) => onOptionChange(row.id, 'monthlyStorage', Number(e.target.value))}
                        className="w-24 text-right pl-6 pr-2 py-1 rounded border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all font-mono text-sm"
                      />
                    </div>
                    <div className="text-[10px] text-slate-400 mt-1">{fmt(annualStorage)} / yr</div>
                  </td>
                  <td className="p-5 text-center">
                    <input 
                        type="number" 
                        value={row.yearsOfLife} 
                        onChange={(e) => onOptionChange(row.id, 'yearsOfLife', Number(e.target.value))}
                        className="w-16 text-center py-1 rounded border border-slate-200 focus:border-blue-500 outline-none font-medium text-sm"
                      />
                  </td>
                  <td className="p-5 text-right bg-blue-50/30 border-l border-blue-50">
                    <div className="text-lg font-bold text-blue-700">{fmt(totalYear1Cost)}</div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};