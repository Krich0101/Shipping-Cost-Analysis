import React, { useState, useMemo } from 'react';
import { Calculator, FileSpreadsheet, Package } from 'lucide-react';
import { AssumptionsBar } from './components/AssumptionsBar';
import { ComparisonTable } from './components/ComparisonTable';
import { VisualBreakdown } from './components/VisualBreakdown';
import { InsightsPanel } from './components/InsightsPanel';
import { GlobalAssumptions, BoothOption } from './types';

const INITIAL_ASSUMPTIONS: GlobalAssumptions = {
  laborRate: 50,
  setupHours: 4,
  eventsPerYear: 3,
};

const INITIAL_DATA: BoothOption[] = [
  {
    id: 1,
    option: "Option 1: Buy New Booth",
    priceOneTime: 7174.80,
    shippingPerEvent: 1000,
    monthlyStorage: 0,
    yearsOfLife: 5,
    laborPeople: 2,
    note: "Asset gained. 300 lbs total."
  },
  {
    id: 2,
    option: "Option 2: Ship Old Booth",
    priceOneTime: 0,
    shippingPerEvent: 7000,
    monthlyStorage: 90,
    yearsOfLife: 2,
    laborPeople: 4,
    note: "Sunk cost. 3,000 lbs total."
  }
];

export default function App() {
  const [assumptions, setAssumptions] = useState<GlobalAssumptions>(INITIAL_ASSUMPTIONS);
  const [options, setOptions] = useState<BoothOption[]>(INITIAL_DATA);

  const handleAssumptionUpdate = (updates: Partial<GlobalAssumptions>) => {
    setAssumptions(prev => ({ ...prev, ...updates }));
  };

  const handleOptionChange = (id: number, field: keyof BoothOption, value: string | number) => {
    setOptions(prev => prev.map(row => 
      row.id === id ? { ...row, [field]: value } : row
    ));
  };

  const downloadCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "BOOTH COST ANALYSIS EXPORT\n\n";
    csvContent += "GLOBAL ASSUMPTIONS\n";
    csvContent += `Events Per Year,${assumptions.eventsPerYear}\n`;
    csvContent += `Labor Rate ($/hr),${assumptions.laborRate}\n`;
    csvContent += `Setup Hours,${assumptions.setupHours}\n\n`;

    csvContent += "OPTION,PRICE (One Time),SHIPPING (Per Event),LABOR (Per Event),STORAGE (Monthly),YEARS,ANNUAL SHIPPING,ANNUAL LABOR,ANNUAL STORAGE,TOTAL YEAR 1 COST\n";

    options.forEach(row => {
      const singleEventLabor = row.laborPeople * assumptions.laborRate * assumptions.setupHours;
      const annualLabor = singleEventLabor * assumptions.eventsPerYear;
      const annualShipping = row.shippingPerEvent * assumptions.eventsPerYear;
      const annualStorage = row.monthlyStorage * 12;
      const totalYear1Cost = Number(row.priceOneTime) + annualShipping + annualLabor + annualStorage;
      
      const safeName = row.option.replace(/,/g, " ");
      const rowString = `${safeName},${row.priceOneTime},${row.shippingPerEvent},${singleEventLabor},${row.monthlyStorage},${row.yearsOfLife},${annualShipping},${annualLabor},${annualStorage},${totalYear1Cost}`;
      csvContent += rowString + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "booth_analysis_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-200">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 leading-tight">BoothWise</h1>
              <p className="text-xs text-slate-500 font-medium">Cost Analysis & Decision Support</p>
            </div>
          </div>
          
          <button 
            onClick={downloadCSV}
            className="group flex items-center gap-2 bg-white border border-slate-200 hover:border-green-500 hover:text-green-700 text-slate-600 px-4 py-2 rounded-lg transition-all duration-200 text-sm font-semibold shadow-sm hover:shadow-md"
          >
            <FileSpreadsheet className="w-4 h-4 text-green-600 group-hover:scale-110 transition-transform" />
            Export CSV
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Top Controls */}
        <section>
          <div className="flex items-center gap-2 mb-4">
             <Package className="w-5 h-5 text-blue-600" />
             <h2 className="text-lg font-bold text-slate-800">Scenario Planning</h2>
          </div>
          <AssumptionsBar 
            assumptions={assumptions} 
            onUpdate={handleAssumptionUpdate} 
          />
        </section>

        {/* Data Entry Table */}
        <section>
          <ComparisonTable 
            options={options} 
            assumptions={assumptions} 
            onOptionChange={handleOptionChange}
          />
        </section>

        {/* Analytics Grid */}
        <section className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <VisualBreakdown options={options} assumptions={assumptions} />
          </div>
          <div className="lg:col-span-2">
            <InsightsPanel options={options} assumptions={assumptions} />
          </div>
        </section>

      </main>
    </div>
  );
}