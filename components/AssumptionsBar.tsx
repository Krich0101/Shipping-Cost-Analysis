import React, { useState, useEffect } from 'react';
import { Calendar, Users, Clock, DollarSign, Settings2 } from 'lucide-react';
import { GlobalAssumptions } from '../types';

interface AssumptionsBarProps {
  assumptions: GlobalAssumptions;
  onUpdate: (updates: Partial<GlobalAssumptions>) => void;
}

const SCENARIOS = [
  { id: 'custom', name: 'Custom Configuration', values: null },
  { id: 'standard', name: 'Standard (3 Events/Yr)', values: { eventsPerYear: 3, laborRate: 50, setupHours: 4 } },
  { id: 'roadshow', name: 'Heavy Roadshow (12 Events/Yr)', values: { eventsPerYear: 12, laborRate: 60, setupHours: 4 } },
  { id: 'complex', name: 'Complex Setup (High Labor)', values: { eventsPerYear: 4, laborRate: 85, setupHours: 12 } },
  { id: 'union', name: 'Union Labor (High Rate)', values: { eventsPerYear: 4, laborRate: 150, setupHours: 6 } },
];

export const AssumptionsBar: React.FC<AssumptionsBarProps> = ({ assumptions, onUpdate }) => {
  const [selectedScenario, setSelectedScenario] = useState('custom');

  // Check if current assumptions match any preset to auto-select it, otherwise keep 'custom'
  useEffect(() => {
    const match = SCENARIOS.find(s => 
      s.values && 
      s.values.eventsPerYear === assumptions.eventsPerYear &&
      s.values.laborRate === assumptions.laborRate &&
      s.values.setupHours === assumptions.setupHours
    );
    if (match) {
      setSelectedScenario(match.id);
    } else {
      setSelectedScenario('custom');
    }
  }, [assumptions]);

  const handleScenarioChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const scenarioId = e.target.value;
    setSelectedScenario(scenarioId);
    
    const scenario = SCENARIOS.find(s => s.id === scenarioId);
    if (scenario && scenario.values) {
      onUpdate(scenario.values);
    }
  };

  const handleManualChange = (field: keyof GlobalAssumptions, value: number) => {
    onUpdate({ [field]: value });
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
      
      {/* Scenario Selector Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-6 border-b border-slate-100">
        <div>
           <h3 className="font-bold text-slate-800 flex items-center gap-2">
             <Settings2 className="w-5 h-5 text-slate-500" />
             Assumption Settings
           </h3>
           <p className="text-xs text-slate-500 mt-1">Adjust global variables to see cost impacts.</p>
        </div>
        
        <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-lg border border-slate-200">
          <label className="text-xs font-semibold text-slate-600 whitespace-nowrap pl-2">Load Scenario:</label>
          <select 
            value={selectedScenario} 
            onChange={handleScenarioChange}
            className="bg-white border border-slate-300 text-slate-700 text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block w-full p-1.5"
          >
            {SCENARIOS.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Events Per Year */}
        <div className="relative group">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">
            Frequency
          </label>
          <div className="flex items-center bg-blue-50 border border-blue-100 rounded-lg p-3 transition-colors group-hover:border-blue-300">
            <div className="bg-blue-200 p-2 rounded-md mr-3 text-blue-700">
              <Calendar className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="text-xs text-blue-800 font-medium">Events per Year</div>
              <input 
                type="number" 
                min="1"
                value={assumptions.eventsPerYear}
                onChange={(e) => handleManualChange('eventsPerYear', Math.max(1, Number(e.target.value)))}
                className="w-full bg-transparent font-bold text-lg text-blue-900 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Labor Rate */}
        <div className="relative group">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">
            Labor Cost
          </label>
          <div className="flex items-center bg-white border border-slate-200 rounded-lg p-3 transition-colors focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500">
            <div className="bg-slate-100 p-2 rounded-md mr-3 text-slate-500">
              <DollarSign className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="text-xs text-slate-500 font-medium">Hourly Rate ($)</div>
              <input 
                type="number" 
                min="0"
                value={assumptions.laborRate}
                onChange={(e) => handleManualChange('laborRate', Number(e.target.value))}
                className="w-full bg-transparent font-bold text-lg text-slate-700 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Setup Hours */}
        <div className="relative group">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">
            Complexity
          </label>
          <div className="flex items-center bg-white border border-slate-200 rounded-lg p-3 transition-colors focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500">
            <div className="bg-slate-100 p-2 rounded-md mr-3 text-slate-500">
              <Clock className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="text-xs text-slate-500 font-medium">Setup Hours (Avg)</div>
              <input 
                type="number" 
                min="0"
                value={assumptions.setupHours}
                onChange={(e) => handleManualChange('setupHours', Number(e.target.value))}
                className="w-full bg-transparent font-bold text-lg text-slate-700 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};