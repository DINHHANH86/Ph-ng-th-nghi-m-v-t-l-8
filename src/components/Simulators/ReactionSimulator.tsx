import React, { useState } from 'react';
import { RefreshCw, Flame, Magnet, Sparkles } from 'lucide-react';

export const ReactionSimulator: React.FC = () => {
  const [tube1Tested, setTube1Tested] = useState<boolean>(false);
  const [isHeated, setIsHeated] = useState<boolean>(false);
  const [reactionProgress, setReactionProgress] = useState<number>(0);
  const [isHeatingActive, setIsHeatingActive] = useState<boolean>(false);
  const [tube2Tested, setTube2Tested] = useState<boolean>(false);

  const handleStartHeating = () => {
    setIsHeatingActive(true);
    let prog = 0;
    const interval = setInterval(() => {
      prog += 20;
      setReactionProgress(prog);
      if (prog >= 100) {
        clearInterval(interval);
        setIsHeatingActive(false);
        setIsHeated(true);
      }
    }, 600);
  };

  const handleReset = () => {
    setTube1Tested(false);
    setIsHeated(false);
    setReactionProgress(0);
    setIsHeatingActive(false);
    setTube2Tested(false);
  };

  return (
    <div className="bg-slate-900 text-slate-100 p-6 rounded-2xl border border-slate-700 shadow-2xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-700 pb-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-rose-500/20 text-rose-400 text-xs font-bold px-2.5 py-1 rounded-full border border-rose-500/30">
              Mô phỏng Thí nghiệm Ảo #3
            </span>
            <span className="text-slate-400 text-sm">SGK KHTN 8 - Bài 2 (Trang 12)</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1">Phản ứng Hóa học giữa Sắt (Fe) và Lưu huỳnh (S)</h3>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium rounded-lg border border-slate-600 transition-colors"
        >
          <RefreshCw className="w-4 h-4" /> Làm lại
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Interactive Actions */}
        <div className="space-y-4 bg-slate-800/60 p-5 rounded-xl border border-slate-700">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Thao tác Thí nghiệm
          </h4>

          {/* Test Tube 1: Before Heating */}
          <div className="p-4 bg-slate-900 rounded-lg border border-slate-700 space-y-2">
            <div className="font-bold text-xs text-amber-400 uppercase">
              Ống nghiệm (1) - Hỗn hợp Fe + S chưa đun
            </div>
            <p className="text-xs text-slate-400">
              Bột sắt (xám đen) trộn bột lưu huỳnh (vàng).
            </p>
            <button
              onClick={() => setTube1Tested(!tube1Tested)}
              className={`w-full py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 border transition-all ${
                tube1Tested
                  ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                  : 'bg-slate-800 hover:bg-slate-700 border-slate-600 text-white'
              }`}
            >
              <Magnet className="w-4 h-4" />
              {tube1Tested ? 'Cất Nam châm' : 'Thử Nam châm lại gần đáy Ống (1)'}
            </button>
          </div>

          {/* Test Tube 2: Bunsen Burner Reaction */}
          <div className="p-4 bg-slate-900 rounded-lg border border-slate-700 space-y-2">
            <div className="font-bold text-xs text-rose-400 uppercase">
              Ống nghiệm (2) - Đun nóng bằng Đèn cồn
            </div>
            <p className="text-xs text-slate-400">
              Cung cấp nhiệt độ kích hoạt phản ứng hóa học.
            </p>
            <button
              disabled={isHeatingActive || isHeated}
              onClick={handleStartHeating}
              className={`w-full py-2.5 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 border transition-all shadow-lg ${
                isHeated
                  ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                  : isHeatingActive
                  ? 'bg-rose-600 border-rose-500 text-white animate-pulse'
                  : 'bg-rose-600 hover:bg-rose-500 border-rose-500 text-white'
              }`}
            >
              <Flame className="w-4 h-4" />
              {isHeated
                ? '✓ Đã phản ứng xong (Tạo FeS)'
                : isHeatingActive
                ? `Đang đun nóng... ${reactionProgress}%`
                : 'Châm Đèn cồn đun nóng Ống (2)'}
            </button>

            {isHeated && (
              <button
                onClick={() => setTube2Tested(!tube2Tested)}
                className={`w-full py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 border transition-all mt-2 ${
                  tube2Tested
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                    : 'bg-slate-800 hover:bg-slate-700 border-slate-600 text-white'
                }`}
              >
                <Magnet className="w-4 h-4" />
                {tube2Tested ? 'Cất Nam châm' : 'Thử Nam châm lại gần sản phẩm Ống (2)'}
              </button>
            )}
          </div>
        </div>

        {/* Middle Column: Lab Bench Stage */}
        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 flex flex-col justify-between items-center relative min-h-[340px] overflow-hidden">
          <div className="w-full flex justify-between items-center text-xs text-slate-400 border-b border-slate-800 pb-2">
            <span>BÀN THÍ NGHIỆM HÓA - LÝ</span>
            <span className="font-mono text-amber-400 font-bold">FE + S ➔ FES</span>
          </div>

          {/* Test Tubes Display */}
          <div className="w-full flex-1 flex items-end justify-around relative py-8">
            {/* Tube 1 */}
            <div className="flex flex-col items-center relative">
              {/* Magnet indicator for Tube 1 */}
              {tube1Tested && (
                <div className="absolute -top-12 animate-bounce bg-red-600 text-white px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1 shadow-lg border border-red-400">
                  <Magnet className="w-3 h-3" />
                  Nam châm HÚT mạnh bột Sắt!
                </div>
              )}

              {/* Glass Tube */}
              <div className="w-10 h-36 border-2 border-slate-400/60 rounded-b-full bg-slate-900/40 backdrop-blur-sm relative flex flex-col justify-end items-center p-1 overflow-hidden shadow-xl">
                {/* Fe + S Mixture */}
                <div className="w-full h-12 bg-gradient-to-t from-amber-600 to-slate-600 rounded-b-full relative flex items-center justify-center">
                  <span className="text-[9px] font-bold text-white bg-black/60 px-1 rounded">
                    Fe + S
                  </span>
                </div>
              </div>
              <span className="text-[11px] font-bold text-slate-300 mt-2">Ống nghiệm (1)</span>
              <span className="text-[10px] text-slate-500">Chưa đun nóng</span>
            </div>

            {/* Tube 2 */}
            <div className="flex flex-col items-center relative">
              {/* Magnet indicator for Tube 2 */}
              {tube2Tested && (
                <div className="absolute -top-12 animate-bounce bg-emerald-600 text-white px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1 shadow-lg border border-emerald-400">
                  <Sparkles className="w-3 h-3" />
                  KHÔNG bị nam châm hút!
                </div>
              )}

              {/* Glass Tube 2 */}
              <div className="w-10 h-36 border-2 border-slate-400/60 rounded-b-full bg-slate-900/40 backdrop-blur-sm relative flex flex-col justify-end items-center p-1 overflow-hidden shadow-xl">
                {/* Substance in Tube 2 */}
                <div
                  className={`w-full rounded-b-full transition-all duration-700 relative flex items-center justify-center ${
                    isHeated
                      ? 'h-10 bg-slate-950 border-t border-slate-700'
                      : isHeatingActive
                      ? 'h-12 bg-rose-600 animate-pulse'
                      : 'h-12 bg-gradient-to-t from-amber-600 to-slate-600'
                  }`}
                >
                  <span className="text-[9px] font-bold text-white bg-black/60 px-1 rounded">
                    {isHeated ? 'FeS (Đen)' : 'Fe + S'}
                  </span>
                </div>
              </div>

              {/* Bunsen Burner */}
              <div className="flex flex-col items-center mt-1">
                {isHeatingActive && (
                  <div className="w-6 h-8 bg-gradient-to-t from-amber-500 via-rose-500 to-amber-200 rounded-t-full animate-pulse blur-[1px]" />
                )}
                <div className="w-12 h-6 bg-slate-700 border border-slate-500 rounded-t-lg" />
              </div>

              <span className="text-[11px] font-bold text-slate-300 mt-2">Ống nghiệm (2)</span>
              <span className="text-[10px] text-rose-400 font-medium">
                {isHeated ? 'Đã đun nóng' : 'Chuẩn bị đun'}
              </span>
            </div>
          </div>

          <div className="w-full text-center text-xs text-slate-400 italic">
            * Quan sát hiện tượng hút nam châm trước và sau khi biến đổi hóa học.
          </div>
        </div>

        {/* Right Column: Phenomenon Explanation */}
        <div className="bg-slate-800/60 p-5 rounded-xl border border-slate-700 flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> So sánh Hiện tượng SGK
            </h4>

            <div className="space-y-3 text-xs leading-relaxed">
              <div className="bg-slate-900 p-3 rounded-lg border border-slate-700">
                <div className="font-bold text-amber-400 mb-1">1. Trộn Fe + S (Biến đổi Vật lý):</div>
                <p className="text-slate-300">
                  Bột sắt giữ nguyên tính chất từ tính. Khi đưa nam châm lại gần đáy Ống (1), nam châm hút
                  chặt các hạt bột sắt ra khỏi hỗn hợp.
                </p>
              </div>

              <div
                className={`p-3 rounded-lg border transition-all ${
                  isHeated
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-200'
                    : 'bg-slate-900 border-slate-700 text-slate-400'
                }`}
              >
                <div className="font-bold text-rose-400 mb-1">2. Đun nóng Fe + S (Biến đổi Hóa học):</div>
                <p className={`text-slate-300 ${isHeated ? 'text-emerald-200 font-medium' : ''}`}>
                  {isHeated
                    ? 'Phản ứng tỏa nhiệt mạnh! Sản phẩm tạo thành là khối chất rắn xốp màu đen (Iron(II) sulfide - FeS). Chất mới này KHÔNG còn tính từ tính và KHÔNG bị nam châm hút.'
                    : 'Chưa châm đèn cồn đun nóng. Bấm nút châm đèn cồn để kích hoạt phản ứng hóa học.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
