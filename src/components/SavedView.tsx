import React from 'react';
import { ScreenType, SavedPrompt } from '../types';
import {
  FolderArchive,
  Terminal,
  Clock,
  ShieldCheck,
  Eye,
  Trash2,
  Copy,
  Plus
} from 'lucide-react';

interface SavedViewProps {
  onNavigate: (screen: ScreenType) => void;
  savedPrompts: SavedPrompt[];
  onSelectPrompt: (prompt: SavedPrompt) => void;
  onDeletePrompt: (id: string) => void;
  onShowToast: (msg: string, type: 'info' | 'success' | 'warning' | 'danger') => void;
}

export const SavedView: React.FC<SavedViewProps> = ({
  onNavigate,
  savedPrompts,
  onSelectPrompt,
  onDeletePrompt,
  onShowToast,
}) => {
  if (savedPrompts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center max-w-md mx-auto space-y-4 font-mono text-[#c9d1d9]">
        <div className="w-12 h-12 rounded bg-[#161b22] text-gray-500 border border-[#30363d] flex items-center justify-center text-xl shadow-xl">
          <FolderArchive className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-bold uppercase text-white tracking-wider">THƯ VIỆN CÂU LỆNH TRỐNG</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Bạn chưa tạo hoặc lưu trữ câu lệnh thí nghiệm nào. Hãy bắt đầu từ danh mục thí nghiệm.
          </p>
        </div>
        <button
          onClick={() => onNavigate('experiments')}
          className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-mono font-bold text-xs rounded border border-blue-500 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> TẠO CÂU LỆNH MỚI
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-4 py-2 font-mono text-[#c9d1d9]">
      <div className="flex justify-between items-center bg-[#0d1117] p-4 rounded-lg border border-[#30363d] shadow-xl">
        <div>
          <h2 className="text-base font-bold text-white font-sans">Thư viện Câu lệnh Đã lưu</h2>
          <p className="text-xs text-gray-400 font-mono">Danh sách các câu lệnh đã tạo và được kiểm định</p>
        </div>
        <button
          onClick={() => onNavigate('experiments')}
          className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded border border-blue-500 transition-all flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> TẠO THÊM CÂU LỆNH
        </button>
      </div>

      <div className="space-y-3">
        {savedPrompts.map((p) => (
          <div
            key={p.id}
            className="bg-[#0d1117] p-4 rounded-lg border border-[#30363d] shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-gray-500 transition-all"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded bg-[#161b22] text-blue-400 border border-[#30363d] flex items-center justify-center text-lg shrink-0">
                <Terminal className="w-5 h-5" />
              </div>

              <div className="space-y-1">
                <h4 className="font-bold text-xs text-white font-sans">{p.title}</h4>
                <div className="text-xs text-gray-400 flex flex-wrap items-center gap-3">
                  <span className="flex items-center gap-1 text-[11px]">
                    <Clock className="w-3.5 h-3.5 text-gray-500" /> {p.date}
                  </span>
                  <span className="text-green-400 font-bold flex items-center gap-1 text-[11px]">
                    <ShieldCheck className="w-3.5 h-3.5" /> Kiểm định: {p.score}/100 đ
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end md:self-center">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(p.text);
                  onShowToast('Đã sao chép câu lệnh!', 'success');
                }}
                className="p-1.5 text-gray-400 hover:text-white rounded hover:bg-[#21262d] transition-colors"
                title="Sao chép"
              >
                <Copy className="w-4 h-4" />
              </button>

              <button
                onClick={() => onDeletePrompt(p.id)}
                className="p-1.5 text-gray-400 hover:text-rose-400 rounded hover:bg-[#21262d] transition-colors"
                title="Xóa"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  onSelectPrompt(p);
                  onNavigate('result');
                }}
                className="px-3.5 py-1.5 bg-[#161b22] hover:bg-[#21262d] text-gray-200 text-xs font-bold rounded border border-[#30363d] transition-colors flex items-center gap-1.5"
              >
                <Eye className="w-4 h-4" /> XEM CHI TIẾT
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
