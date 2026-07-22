import React from 'react';
import { ScreenType } from '../types';
import {
  Home,
  BookOpen,
  FlaskConical,
  Wand2,
  ClipboardCheck,
  FolderArchive,
  Lock,
  Atom,
  Info,
  Play
} from 'lucide-react';

interface SidebarProps {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  isBookUploaded: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentScreen, onNavigate, isBookUploaded }) => {
  const navItems = [
    { id: 'home', label: 'Trang chủ', icon: Home, requiresBook: false },
    { id: 'library', label: 'Kho SGK', icon: BookOpen, requiresBook: false },
    { id: 'experiments', label: 'Thí nghiệm', icon: FlaskConical, requiresBook: false },
    { id: 'generator', label: 'Tạo câu lệnh', icon: Wand2, requiresBook: true },
    { id: 'simulator', label: 'Mô phỏng Live', icon: Play, requiresBook: false },
    { id: 'validation', label: 'Kiểm định', icon: ClipboardCheck, requiresBook: false },
    { id: 'saved', label: 'Thư viện', icon: FolderArchive, requiresBook: false },
  ];

  return (
    <aside className="w-60 bg-[#0d1117] border-r border-[#30363d] text-[#c9d1d9] flex flex-col shrink-0 z-20 shadow-2xl">
      {/* Brand Header */}
      <div className="h-14 flex items-center px-4 border-b border-[#30363d] bg-[#0d1117] justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-mono font-bold text-sm shadow-md shadow-blue-500/20">
            Ω
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-xs tracking-wider text-white uppercase font-mono">PHYSICS 8</span>
            <span className="text-[9px] font-bold text-blue-400 tracking-widest uppercase">LAB TERMINAL</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto py-4 px-2.5 space-y-1">
        <div className="px-2 pb-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest font-mono">
          SYSTEM MODULES
        </div>
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            const isLocked = item.requiresBook && !isBookUploaded;

            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.id as ScreenType)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded text-xs transition-all font-medium ${
                    isActive
                      ? 'bg-[#21262d] text-blue-400 font-bold border border-[#30363d] shadow-sm'
                      : 'text-gray-400 hover:bg-[#161b22] hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : 'text-gray-500'}`} />
                    <span className="tracking-tight">{item.label}</span>
                  </div>

                  {item.requiresBook && !isBookUploaded && (
                    <Lock className="w-3.5 h-3.5 text-red-400" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer Info */}
      <div className="p-3 border-t border-[#30363d] bg-[#0d1117]">
        <div className="bg-[#161b22] rounded p-3 border border-[#30363d] text-xs text-gray-400 space-y-1">
          <div className="flex items-center gap-1.5 text-blue-400 font-bold text-[11px] uppercase tracking-wider">
            <Info className="w-3.5 h-3.5" />
            <span>NGUYÊN TẮC KHÓA NGUỒN</span>
          </div>
          <p className="text-[10px] leading-relaxed text-gray-400 font-mono">
            Nguồn tri thức được khóa 100% từ SGK đã xác minh để bảo đảm chính xác KHTN 8.
          </p>
        </div>
      </div>
    </aside>
  );
};
