import React, { useState } from 'react';
import { ScreenType, Experiment } from '../types';
import {
  Search,
  FlaskConical,
  Eye,
  Wand2,
  Lock,
  X,
  CheckCircle2,
  ShieldCheck,
  BookOpen,
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';

interface ExperimentsViewProps {
  onNavigate: (screen: ScreenType) => void;
  isBookUploaded: boolean;
  experiments: Experiment[];
  onSelectExperiment: (expId: string) => void;
}

export const ExperimentsView: React.FC<ExperimentsViewProps> = ({
  onNavigate,
  isBookUploaded,
  experiments,
  onSelectExperiment,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedChapter, setSelectedChapter] = useState<string>('ALL');
  const [sourceModalExp, setSourceModalExp] = useState<Experiment | null>(null);

  // Filter experiments
  const filteredExps = experiments.filter((exp) => {
    const matchesQuery =
      exp.experiment_title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.lesson_title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.chapter_title.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesChapter = selectedChapter === 'ALL' || exp.chapter_number === selectedChapter;

    return matchesQuery && matchesChapter;
  });

  const handleStartPrompt = (expId: string) => {
    onSelectExperiment(expId);
    onNavigate('generator');
  };

  if (!isBookUploaded) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center max-w-md mx-auto space-y-4 font-mono text-[#c9d1d9]">
        <div className="w-12 h-12 rounded bg-[#161b22] text-red-400 border border-[#30363d] flex items-center justify-center text-xl shadow-xl">
          <Lock className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-bold uppercase text-white tracking-wider">CHƯA KHÓA NGUỒN SGK</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Vui lòng tải hoặc xác nhận nguồn SGK Khoa học tự nhiên 8 trước khi xem danh mục thí nghiệm.
          </p>
        </div>
        <button
          onClick={() => onNavigate('library')}
          className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-mono font-bold text-xs rounded border border-blue-500 transition-colors"
        >
          ĐẾN KHO SGK NGAY
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-4 py-2 text-[#c9d1d9]">
      {/* Top Filter Bar */}
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3 bg-[#0d1117] p-3 rounded-lg border border-[#30363d]">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Tìm kiếm theo tên thí nghiệm, bài học, từ khóa..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#161b22] border border-[#30363d] rounded pl-9 pr-3 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 font-mono transition-colors"
          />
        </div>

        {/* Chapter Filter Dropdown */}
        <div className="flex items-center gap-2 shrink-0">
          <SlidersHorizontal className="w-3.5 h-3.5 text-gray-400" />
          <select
            value={selectedChapter}
            onChange={(e) => setSelectedChapter(e.target.value)}
            className="bg-[#161b22] border border-[#30363d] text-xs text-gray-200 rounded px-2.5 py-1.5 outline-none focus:border-blue-500 font-mono font-medium"
          >
            <option value="ALL">TẤT CẢ CÁC CHƯƠNG (3 CHƯƠNG)</option>
            <option value="III">CHƯƠNG III: KHỐI LƯỢNG RIÊNG &amp; ÁP SUẤT</option>
            <option value="V">CHƯƠNG V: ĐIỆN</option>
            <option value="VI">CHƯƠNG VI: NHIỆT</option>
            <option value="I">CHƯƠNG I: PHẢN ỨNG HÓA HỌC</option>
          </select>
        </div>
      </div>

      {/* Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredExps.map((exp) => (
          <div
            key={exp.experiment_id}
            className="bg-[#0d1117] border border-[#30363d] rounded-lg overflow-hidden shadow-sm hover:border-gray-500 transition-all flex flex-col justify-between group"
          >
            {/* Top Badge Banner */}
            <div className="bg-[#161b22] p-4 border-b border-[#30363d] relative space-y-2">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded">
                  CHƯƠNG {exp.chapter_number} • BÀI {exp.lesson_number}
                </span>

                <span className="text-[10px] font-mono font-bold text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> VERIFIED
                </span>
              </div>

              <h3 className="text-sm font-bold text-white leading-snug group-hover:text-blue-400 transition-colors font-sans">
                {exp.experiment_title}
              </h3>
              <p className="text-xs text-gray-400 line-clamp-2 italic font-sans">{exp.experiment_goal}</p>

              <div className="text-[10px] text-gray-500 flex items-center gap-1 font-mono pt-1">
                <BookOpen className="w-3 h-3" /> SGK TRANG {exp.printed_page}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-3 bg-[#0d1117] flex items-center justify-between border-t border-[#30363d]">
              <button
                onClick={() => setSourceModalExp(exp)}
                className="text-xs text-gray-400 hover:text-white font-mono flex items-center gap-1 py-1 px-2 rounded hover:bg-[#161b22] transition-colors"
              >
                <Eye className="w-3.5 h-3.5 text-gray-400" /> Nguồn
              </button>

              <button
                onClick={() => handleStartPrompt(exp.experiment_id)}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-mono font-bold rounded border border-blue-500 transition-colors flex items-center gap-1.5"
              >
                <Wand2 className="w-3.5 h-3.5" /> Tạo câu lệnh
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Source Details Modal */}
      {sourceModalExp && (
        <div className="fixed inset-0 bg-[#0a0c10]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0d1117] border border-[#30363d] rounded-lg shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden text-[#c9d1d9] font-mono">
            {/* Modal Header */}
            <div className="p-4 bg-[#161b22] border-b border-[#30363d] flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2">
                <span className="bg-green-500/10 text-green-400 text-[10px] font-bold px-2 py-0.5 rounded border border-green-500/30 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> NGUỒN SGK CHUẨN
                </span>
                <span className="text-xs text-gray-400">
                  {sourceModalExp.book_series} (Trang {sourceModalExp.printed_page})
                </span>
              </div>
              <button
                onClick={() => setSourceModalExp(null)}
                className="p-1 text-gray-400 hover:text-white rounded hover:bg-[#161b22] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 overflow-y-auto space-y-4 text-xs">
              <div>
                <h3 className="text-base font-bold text-white font-sans">{sourceModalExp.experiment_title}</h3>
                <p className="text-blue-400 mt-1 font-mono italic">
                  Mục tiêu: {sourceModalExp.experiment_goal}
                </p>
              </div>

              {/* Apparatus */}
              <div className="bg-[#161b22] p-3 rounded border border-[#30363d] space-y-1.5">
                <h4 className="font-bold text-gray-400 uppercase text-[10px] tracking-widest">
                  1. DỤNG CỤ &amp; VẬT LIỆU THÍ NGHIỆM (KHÓA)
                </h4>
                <ul className="list-disc pl-4 space-y-1 text-gray-300 font-sans">
                  {sourceModalExp.apparatus.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                  {sourceModalExp.materials.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* Ordered Steps */}
              <div className="bg-[#161b22] p-3 rounded border border-[#30363d] space-y-1.5">
                <h4 className="font-bold text-gray-400 uppercase text-[10px] tracking-widest">
                  2. TRÌNH TỰ TIẾN HÀNH (SGK)
                </h4>
                <ol className="list-decimal pl-4 space-y-1 text-gray-300 font-sans">
                  {sourceModalExp.ordered_steps.map((step, i) => (
                    <li key={i} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              {/* Expected phenomena & safety */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-[#161b22] p-3 rounded border border-[#30363d] space-y-1 font-sans">
                  <h4 className="font-bold uppercase text-[10px] text-blue-400 font-mono">HIỆN TƯỢNG MÔ PHỎNG</h4>
                  <p className="leading-relaxed text-gray-300">{sourceModalExp.expected_phenomena}</p>
                </div>
                <div className="bg-[#161b22] p-3 rounded border border-[#30363d] space-y-1 font-sans">
                  <h4 className="font-bold uppercase text-[10px] text-red-400 font-mono">LƯU Ý AN TOÀN</h4>
                  <p className="leading-relaxed text-gray-300">{sourceModalExp.safety_notes}</p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-3 bg-[#161b22] border-t border-[#30363d] flex justify-between items-center shrink-0">
              <span className="text-[10px] text-gray-400 italic">
                Nội dung đã khóa theo nguyên bản SGK KHTN 8.
              </span>
              <button
                onClick={() => {
                  const id = sourceModalExp.experiment_id;
                  setSourceModalExp(null);
                  handleStartPrompt(id);
                }}
                className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded border border-blue-500 transition-colors flex items-center gap-1.5"
              >
                <span>TẠO CÂU LỆNH THÍ NGHIỆM NÀY</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
