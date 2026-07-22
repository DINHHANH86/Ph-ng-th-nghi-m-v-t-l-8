import React from 'react';
import { ScreenType } from '../types';
import { ShieldCheck, ShieldAlert, Atom, User } from 'lucide-react';

interface HeaderProps {
  currentScreen: ScreenType;
  isBookUploaded: boolean;
  bookSeries: string;
}

const SCREEN_TITLES: Record<ScreenType, string> = {
  home: 'Trang chủ',
  library: 'Kho SGK & Tài liệu',
  experiments: 'Danh mục Thí nghiệm',
  generator: 'Trình tạo Câu lệnh Thí nghiệm ảo',
  result: 'Kết quả Câu lệnh & Mã Mô phỏng',
  validation: 'Hệ thống Kiểm định Quality Audit',
  saved: 'Thư viện Câu lệnh đã lưu',
  simulator: 'Mô phỏng Thí nghiệm Tương tác Live',
};

export const Header: React.FC<HeaderProps> = ({ currentScreen, isBookUploaded, bookSeries }) => {
  return (
    <header className="h-14 bg-[#0d1117] border-b border-[#30363d] flex items-center justify-between px-6 z-10 shrink-0 text-[#c9d1d9]">
      <div className="flex items-center gap-4">
        <h1 className="text-xs font-bold uppercase tracking-wider text-gray-400 font-mono">
          SYSTEM TERMINAL / <span className="text-white font-sans font-semibold text-sm">{SCREEN_TITLES[currentScreen]}</span>
        </h1>
        <div className="h-4 w-px bg-[#30363d]"></div>
        <div className="hidden sm:flex items-center gap-2 text-xs font-mono">
          <span className="text-green-500 flex items-center gap-1.5 font-bold text-[11px]">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> OPERATIONAL
          </span>
          <span className="text-gray-500 text-[11px]">/ NODE: SGK-GDPT2018</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Source Status Badge */}
        {isBookUploaded ? (
          <div className="px-2.5 py-1 rounded text-[11px] font-mono font-bold bg-green-500/10 text-green-400 border border-green-500/30 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-green-400" />
            <span>KHÓA NGUỒN: {bookSeries}</span>
          </div>
        ) : (
          <div className="px-2.5 py-1 rounded text-[11px] font-mono font-bold bg-red-500/10 text-red-400 border border-red-500/30 flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
            <span>CHƯA KHÓA SGK</span>
          </div>
        )}

        {/* User avatar */}
        <div className="w-8 h-8 rounded bg-[#21262d] border border-[#30363d] flex items-center justify-center text-gray-300">
          <User className="w-4 h-4 text-gray-400" />
        </div>
      </div>
    </header>
  );
};
