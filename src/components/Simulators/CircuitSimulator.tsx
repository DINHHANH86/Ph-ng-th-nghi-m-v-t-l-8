import React, { useState } from 'react';
import { RefreshCw, Zap, Lightbulb, Power } from 'lucide-react';

export const CircuitSimulator: React.FC = () => {
  const [isSwitchClosed, setIsSwitchClosed] = useState<boolean>(false);
  const [wire1Connected, setWire1Connected] = useState<boolean>(true); // Battery (+) to Switch
  const [wire2Connected, setWire2Connected] = useState<boolean>(true); // Switch to Bulb
  const [wire3Connected, setWire3Connected] = useState<boolean>(true); // Bulb to Battery (-)
  const [isShortCircuit, setIsShortCircuit] = useState<boolean>(false);

  // Circuit logic
  const isCompleteCircuit =
    wire1Connected && wire2Connected && wire3Connected && isSwitchClosed && !isShortCircuit;

  const handleToggleSwitch = () => {
    setIsSwitchClosed(!isSwitchClosed);
  };

  const handleReset = () => {
    setIsSwitchClosed(false);
    setWire1Connected(true);
    setWire2Connected(true);
    setWire3Connected(true);
    setIsShortCircuit(false);
  };

  return (
    <div className="bg-slate-900 text-slate-100 p-6 rounded-2xl border border-slate-700 shadow-2xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-700 pb-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-amber-500/20 text-amber-400 text-xs font-bold px-2.5 py-1 rounded-full border border-amber-500/30">
              Mô phỏng Thí nghiệm Ảo #2
            </span>
            <span className="text-slate-400 text-sm">SGK KHTN 8 - Bài 22 (Trang 91)</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1">Lắp ráp Mạch điện đơn giản làm sáng bóng đèn</h3>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium rounded-lg border border-slate-600 transition-colors"
        >
          <RefreshCw className="w-4 h-4" /> Làm lại
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Circuit Control Panel */}
        <div className="space-y-4 bg-slate-800/60 p-5 rounded-xl border border-slate-700">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Bảng Điều khiển Mạch điện
          </h4>

          {/* Switch Toggle */}
          <div className="p-4 bg-slate-900 rounded-lg border border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`p-2.5 rounded-lg ${
                  isSwitchClosed ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-800 text-slate-500'
                }`}
              >
                <Power className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-sm text-white">Khóa K (Công tắc)</div>
                <div className="text-xs text-slate-400">
                  {isSwitchClosed ? 'Trạng thái: ĐÓN̂G (Mạch kín)' : 'Trạng thái: MỞ (Ngắt mạch)'}
                </div>
              </div>
            </div>

            <button
              onClick={handleToggleSwitch}
              className={`px-4 py-2 rounded-lg font-bold text-xs transition-all shadow-md ${
                isSwitchClosed
                  ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                  : 'bg-slate-700 hover:bg-slate-600 text-slate-200'
              }`}
            >
              {isSwitchClosed ? 'MỞ KHÓA K' : 'ĐÓNG KHÓA K'}
            </button>
          </div>

          {/* Wire Connectors */}
          <div className="space-y-2 pt-2">
            <div className="text-xs font-semibold text-slate-400 uppercase">Thao tác Dây nối:</div>

            <button
              onClick={() => setWire1Connected(!wire1Connected)}
              className={`w-full py-2 px-3 rounded-lg text-xs font-medium border flex items-center justify-between transition-all ${
                wire1Connected
                  ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300'
                  : 'border-red-500/50 bg-red-500/10 text-red-300'
              }`}
            >
              <span>Dây 1: Cực (+) Pin ➔ Công tắc K</span>
              <span className="font-bold">{wire1Connected ? 'Đã nối' : 'Đã ngắt'}</span>
            </button>

            <button
              onClick={() => setWire2Connected(!wire2Connected)}
              className={`w-full py-2 px-3 rounded-lg text-xs font-medium border flex items-center justify-between transition-all ${
                wire2Connected
                  ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300'
                  : 'border-red-500/50 bg-red-500/10 text-red-300'
              }`}
            >
              <span>Dây 2: Công tắc K ➔ Bóng đèn</span>
              <span className="font-bold">{wire2Connected ? 'Đã nối' : 'Đã ngắt'}</span>
            </button>

            <button
              onClick={() => setWire3Connected(!wire3Connected)}
              className={`w-full py-2 px-3 rounded-lg text-xs font-medium border flex items-center justify-between transition-all ${
                wire3Connected
                  ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300'
                  : 'border-red-500/50 bg-red-500/10 text-red-300'
              }`}
            >
              <span>Dây 3: Bóng đèn ➔ Cực (-) Pin</span>
              <span className="font-bold">{wire3Connected ? 'Đã nối' : 'Đã ngắt'}</span>
            </button>
          </div>

          {/* Fault injection button */}
          <button
            onClick={() => setIsShortCircuit(!isShortCircuit)}
            className={`w-full py-2 px-3 rounded-lg text-xs font-bold border transition-all ${
              isShortCircuit
                ? 'bg-red-600/30 border-red-500 text-red-300 animate-pulse'
                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-400'
            }`}
          >
            {isShortCircuit ? '⚠️ Cảnh báo Đoản mạch! (Sử dũng dây ngắt)' : 'Thử tình huống: Chập mạch / Đoản mạch'}
          </button>
        </div>

        {/* Middle Column: Interactive Visual Circuit Stage */}
        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 flex flex-col justify-between items-center relative min-h-[320px] overflow-hidden">
          <div className="w-full flex justify-between items-center text-xs text-slate-400 border-b border-slate-800 pb-2">
            <span>SƠ ĐỒ MẠCH ĐIỆN VẬT LÝ</span>
            <span className={`font-mono font-bold ${isCompleteCircuit ? 'text-amber-400' : 'text-slate-500'}`}>
              {isCompleteCircuit ? 'MẠCH KÍN - ĐÈN SÁNG' : 'MẠCH HỞ'}
            </span>
          </div>

          {/* Visual Components Stage */}
          <div className="w-full flex-1 flex items-center justify-around relative my-6">
            {/* Battery 3V */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-28 bg-gradient-to-b from-blue-600 via-blue-700 to-slate-800 rounded-lg border-2 border-blue-400 shadow-xl flex flex-col items-center justify-between p-2 relative">
                {/* Positive terminal */}
                <div className="w-5 h-3 bg-amber-400 rounded-t absolute -top-3 border border-amber-300 shadow-sm" />
                <span className="text-xs font-black text-amber-300 mt-1">+</span>
                <span className="text-[10px] font-bold text-white text-center">PIN 3V</span>
                <span className="text-xs font-black text-slate-300 mb-1">-</span>
              </div>
              <span className="text-[11px] font-semibold text-slate-400 mt-2">Nguồn điện (Pin)</span>
            </div>

            {/* Circuit Wire SVG Connection lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
              {/* Wire 1: Battery (+) to Switch */}
              {wire1Connected && (
                <path
                  d="M 120 70 L 220 70"
                  stroke={isCompleteCircuit ? '#f59e0b' : '#3b82f6'}
                  strokeWidth="4"
                  strokeDasharray={isCompleteCircuit ? '8 4' : 'none'}
                  className={isCompleteCircuit ? 'animate-pulse' : ''}
                />
              )}

              {/* Wire 2: Switch to Bulb */}
              {wire2Connected && (
                <path
                  d="M 270 70 L 360 70"
                  stroke={isCompleteCircuit ? '#f59e0b' : '#3b82f6'}
                  strokeWidth="4"
                  strokeDasharray={isCompleteCircuit ? '8 4' : 'none'}
                  className={isCompleteCircuit ? 'animate-pulse' : ''}
                />
              )}

              {/* Wire 3: Bulb to Battery (-) */}
              {wire3Connected && (
                <path
                  d="M 380 120 L 380 180 L 120 180 L 120 130"
                  stroke={isCompleteCircuit ? '#f59e0b' : '#3b82f6'}
                  strokeWidth="4"
                  fill="none"
                  strokeDasharray={isCompleteCircuit ? '8 4' : 'none'}
                  className={isCompleteCircuit ? 'animate-pulse' : ''}
                />
              )}
            </svg>

            {/* Switch K */}
            <div className="flex flex-col items-center z-10">
              <div
                onClick={handleToggleSwitch}
                className="w-16 h-16 bg-slate-800 border-2 border-slate-600 rounded-xl flex items-center justify-center cursor-pointer hover:border-amber-400 transition-all shadow-lg"
              >
                <div
                  className={`w-10 h-2 bg-amber-400 rounded transition-transform origin-left ${
                    isSwitchClosed ? 'rotate-0' : '-rotate-45'
                  }`}
                />
              </div>
              <span className="text-[11px] font-semibold text-slate-400 mt-2">Khóa K</span>
            </div>

            {/* Lightbulb */}
            <div className="flex flex-col items-center z-10">
              <div className="relative">
                <Lightbulb
                  className={`w-20 h-20 transition-all duration-300 ${
                    isCompleteCircuit
                      ? 'text-amber-300 drop-shadow-[0_0_35px_rgba(251,191,36,0.9)] scale-110'
                      : 'text-slate-600'
                  }`}
                />
                {isCompleteCircuit && (
                  <div className="absolute inset-0 bg-amber-400/20 rounded-full blur-xl animate-ping" />
                )}
              </div>
              <span className="text-[11px] font-semibold text-slate-400 mt-2">Bóng đèn 2.5V</span>
            </div>
          </div>

          <div className="w-full text-center text-xs text-slate-400 italic">
            * Bấm vào Khóa K hoặc Bảng điều khiển để đóng/mở mạch điện.
          </div>
        </div>

        {/* Right Column: Observation & Physics Theory */}
        <div className="bg-slate-800/60 p-5 rounded-xl border border-slate-700 flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4" /> Dấu hiệu Nhận biết & Kết luận SGK
            </h4>

            <div className="space-y-3 text-xs leading-relaxed">
              <div
                className={`p-3.5 rounded-lg border font-medium ${
                  isCompleteCircuit
                    ? 'bg-amber-500/20 border-amber-500/40 text-amber-200'
                    : isShortCircuit
                    ? 'bg-red-500/20 border-red-500/40 text-red-200'
                    : 'bg-slate-900 border-slate-700 text-slate-300'
                }`}
              >
                {isCompleteCircuit ? (
                  <div>
                    <span className="font-bold text-amber-400 block mb-1">
                      💡 ĐÓNG MẠCH KÍN ➔ ĐÈN PHÁT SÁNG!
                    </span>
                    Khi công tắc K đóng, dòng điện có chiều từ cực dương (+) của nguồn qua công tắc, qua
                    dây tóc bóng đèn và về cực âm (-) làm bóng đèn nóng đỏ phát sáng.
                  </div>
                ) : isShortCircuit ? (
                  <div>
                    <span className="font-bold text-red-400 block mb-1">⚠️ CẢNH BÁO ĐOẢN MẠCH!</span>
                    Dòng điện chạy trực tiếp giữa hai cực của pin không qua bóng đèn gây nóng pin và nguy
                    hiểm. Dây rơ-le an toàn đã ngắt mạch.
                  </div>
                ) : (
                  <div>
                    <span className="font-bold text-slate-400 block mb-1">🔌 MẠCH HỞ ➔ ĐÈN TẮT</span>
                    Công tắc K mở hoặc dây nối bị ngắt khiến dòng điện không thể tạo thành vòng kín. Bóng
                    đèn không phát sáng.
                  </div>
                )}
              </div>

              <div className="bg-slate-900/80 p-3.5 rounded-lg border border-slate-700 text-slate-300 space-y-2">
                <div className="font-bold text-amber-400 text-xs">Ghi nhớ Vật lý 8 (Trang 92):</div>
                <ul className="list-disc pl-4 space-y-1 text-slate-400">
                  <li>Mạch điện kín bao gồm nguồn điện, dây nối và thiết bị tiêu thụ điện.</li>
                  <li>Dòng điện trong mạch kín chỉ chạy khi công tắc ở trạng thái đóng.</li>
                  <li>Chiều dòng điện quy ước: từ cực dương qua dây nối đến cực âm của nguồn.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
