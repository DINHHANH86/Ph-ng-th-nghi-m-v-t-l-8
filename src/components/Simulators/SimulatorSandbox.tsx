import React, { useState } from 'react';
import { DensitySimulator } from './DensitySimulator';
import { CircuitSimulator } from './CircuitSimulator';
import { ReactionSimulator } from './ReactionSimulator';
import { Atom, Scale, Zap, Flame } from 'lucide-react';

export const SimulatorSandbox: React.FC = () => {
  const [selectedSim, setSelectedSim] = useState<'density' | 'circuit' | 'reaction'>('density');

  return (
    <div className="max-w-6xl mx-auto space-y-4 py-2 font-mono text-[#c9d1d9]">
      {/* Top Selector Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#0d1117] p-4 rounded-lg border border-[#30363d] shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded bg-[#161b22] text-blue-400 border border-[#30363d] flex items-center justify-center">
            <Atom className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white font-sans">Mô phỏng Thí nghiệm Tương tác Live</h2>
            <p className="text-xs text-gray-400 font-mono">Trải nghiệm chạy thử thí nghiệm ảo Vật lý 8 trực tiếp</p>
          </div>
        </div>

        {/* Tab Selector Buttons */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedSim('density')}
            className={`px-3 py-1.5 rounded text-xs font-bold transition-all flex items-center gap-2 border ${
              selectedSim === 'density'
                ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                : 'bg-[#161b22] text-gray-400 border-[#30363d] hover:text-white'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>Thí nghiệm 1: Đo Khối lượng riêng</span>
          </button>

          <button
            onClick={() => setSelectedSim('circuit')}
            className={`px-3 py-1.5 rounded text-xs font-bold transition-all flex items-center gap-2 border ${
              selectedSim === 'circuit'
                ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                : 'bg-[#161b22] text-gray-400 border-[#30363d] hover:text-white'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>Thí nghiệm 2: Mạch điện đơn giản</span>
          </button>

          <button
            onClick={() => setSelectedSim('reaction')}
            className={`px-3 py-1.5 rounded text-xs font-bold transition-all flex items-center gap-2 border ${
              selectedSim === 'reaction'
                ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                : 'bg-[#161b22] text-gray-400 border-[#30363d] hover:text-white'
            }`}
          >
            <Flame className="w-4 h-4" />
            <span>Thí nghiệm 3: Sắt + Lưu huỳnh</span>
          </button>
        </div>
      </div>

      {/* Selected Simulator */}
      {selectedSim === 'density' && <DensitySimulator />}
      {selectedSim === 'circuit' && <CircuitSimulator />}
      {selectedSim === 'reaction' && <ReactionSimulator />}
    </div>
  );
};
