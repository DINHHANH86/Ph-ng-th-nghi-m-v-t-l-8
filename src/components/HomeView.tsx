import React from 'react';
import { ScreenType, Experiment, SavedPrompt } from '../types';
import {
  Atom,
  Book,
  FlaskConical,
  Terminal,
  Award,
  Upload,
  Wand2,
  Search,
  CheckCircle2,
  Lock,
  Play
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (screen: ScreenType) => void;
  isBookUploaded: boolean;
  bookSeries: string;
  experiments: Experiment[];
  savedPrompts: SavedPrompt[];
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  isBookUploaded,
  bookSeries,
  experiments,
  savedPrompts,
}) => {
  const verifiedCount = savedPrompts.filter((p) => p.score >= 90).length;

  return (
    <div className="max-w-6xl mx-auto space-y-6 py-2 text-[#c9d1d9]">
      {/* Hero Terminal Banner */}
      <div className="bg-[#0d1117] border border-[#30363d] rounded-lg p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-3 max-w-2xl text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-[11px] font-mono text-blue-400 uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span> SYSTEM TERMINAL // PHYSICS 8 VIRTUAL LAB
          </div>
          <h2 className="text-2xl md:text-4xl font-bold text-white tracking-tight">
            PHYSICS 8 <span className="text-blue-400 font-mono">PROMPT STUDIO</span>
          </h2>
          <p className="text-xs text-gray-400 font-mono leading-relaxed">
            "Từ SGK đến phòng thí nghiệm ảo – chuẩn kiến thức Vật lý KHTN 8, chuẩn quy trình, tương tác trực quan."
          </p>
        </div>

        <div className="w-16 h-16 bg-[#161b22] border border-[#30363d] text-blue-400 rounded-lg flex items-center justify-center text-3xl shrink-0">
          <Atom className="w-10 h-10 stroke-[2]" />
        </div>
      </div>

      {/* High Density Metrics Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Metric 1 */}
        <div className="bg-[#0d1117] p-4 rounded-lg border border-[#30363d] flex flex-col justify-between">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 font-mono">
              SGK NGUỒN
            </span>
            <div className="w-6 h-6 bg-[#161b22] border border-[#30363d] text-blue-400 rounded flex items-center justify-center text-xs">
              <Book className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-mono font-bold text-blue-400">{isBookUploaded ? '01' : '00'}</div>
          <div className="text-[11px] text-gray-500 font-mono mt-1 truncate">
            {isBookUploaded ? bookSeries : 'Chưa tải SGK'}
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-[#0d1117] p-4 rounded-lg border border-[#30363d] flex flex-col justify-between">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 font-mono">
              THÍ NGHIỆM KHTN 8
            </span>
            <div className="w-6 h-6 bg-[#161b22] border border-[#30363d] text-green-400 rounded flex items-center justify-center text-xs">
              <FlaskConical className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-mono font-bold text-green-400">
            {isBookUploaded ? String(experiments.length).padStart(2, '0') : '00'}
          </div>
          <div className="text-[11px] text-gray-500 font-mono mt-1">Hồ sơ trích xuất SGK</div>
        </div>

        {/* Metric 3 */}
        <div className="bg-[#0d1117] p-4 rounded-lg border border-[#30363d] flex flex-col justify-between">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 font-mono">
              CÂU LỆNH ĐÃ TẠO
            </span>
            <div className="w-6 h-6 bg-[#161b22] border border-[#30363d] text-amber-400 rounded flex items-center justify-center text-xs">
              <Terminal className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-mono font-bold text-amber-400">
            {String(savedPrompts.length).padStart(2, '0')}
          </div>
          <div className="text-[11px] text-gray-500 font-mono mt-1">Lưu trữ trong thư viện</div>
        </div>

        {/* Metric 4 */}
        <div className="bg-[#0d1117] p-4 rounded-lg border border-[#30363d] flex flex-col justify-between">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 font-mono">
              VƯỢT KIỂM ĐỊNH
            </span>
            <div className="w-6 h-6 bg-[#161b22] border border-[#30363d] text-cyan-400 rounded flex items-center justify-center text-xs">
              <Award className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-mono font-bold text-cyan-400">
            {String(verifiedCount).padStart(2, '0')}
          </div>
          <div className="text-[11px] text-gray-500 font-mono mt-1">Đạt chuẩn &gt;= 90/100</div>
        </div>
      </div>

      {/* Primary High Density Actions */}
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        {!isBookUploaded ? (
          <button
            onClick={() => onNavigate('library')}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs rounded border border-blue-500 transition-colors flex items-center gap-2"
          >
            <Upload className="w-4 h-4" />
            <span>TẢI & KHÓA SGK KHOA HỌC TỰ NHIÊN 8</span>
          </button>
        ) : (
          <>
            <button
              onClick={() => onNavigate('generator')}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs rounded border border-blue-500 transition-colors flex items-center gap-2"
            >
              <Wand2 className="w-4 h-4" />
              <span>TẠO CÂU LỆNH THÍ NGHIỆM ẢO MÓI</span>
            </button>

            <button
              onClick={() => onNavigate('experiments')}
              className="px-5 py-2.5 bg-[#21262d] hover:bg-[#30363d] text-gray-200 font-medium text-xs rounded border border-[#30363d] transition-colors flex items-center gap-2"
            >
              <Search className="w-4 h-4 text-gray-400" />
              <span>KHÁM PHÁ DANH MỤC THÍ NGHIỆM</span>
            </button>
          </>
        )}

        <button
          onClick={() => onNavigate('simulator')}
          className="px-5 py-2.5 bg-[#161b22] hover:bg-[#21262d] text-cyan-400 font-medium text-xs rounded border border-cyan-500/40 transition-colors flex items-center gap-2"
        >
          <Play className="w-4 h-4" />
          <span>THỬ MÔ PHỎNG THÍ NGHIỆM LIVE</span>
        </button>
      </div>

      {/* Textbook Lock Banner */}
      <div className="bg-[#0d1117] border border-[#30363d] rounded-lg p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-green-400 font-mono font-bold text-xs uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4" />
            <span>CAM KẾT CHUẨN KIẾN THỨC SGK KHOA HỌC TỰ NHIÊN LỚP 8</span>
          </div>
          <p className="text-xs text-gray-400 max-w-2xl leading-relaxed font-mono">
            Hệ thống áp dụng thuật toán kiểm định khóa nguồn (Lock-Source AI Prompting) cấm tự ý chế tạo
            dụng cụ, sai lệch kết quả thí nghiệm hoặc đưa kiến thức vượt cấp.
          </p>
        </div>

        <button
          onClick={() => onNavigate('library')}
          className="px-4 py-2 bg-[#21262d] hover:bg-[#30363d] text-gray-300 text-xs font-mono font-bold rounded border border-[#30363d] whitespace-nowrap transition-colors"
        >
          QUẢN LÝ NGUỒN SGK
        </button>
      </div>
    </div>
  );
};
