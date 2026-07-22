import React, { useState } from 'react';
import { RefreshCw, CheckCircle, Info, Scale, Ruler } from 'lucide-react';

interface BlockMaterial {
  name: string;
  density: number; // g/cm3
  color: string;
  label: string;
}

const MATERIALS: BlockMaterial[] = [
  { name: 'Khối Gỗ', density: 0.8, color: '#d97706', label: 'Gỗ tự nhiên' },
  { name: 'Khối Nhôm', density: 2.7, color: '#94a3b8', label: 'Nhôm nguyên chất' },
  { name: 'Khối Sắt', density: 7.8, color: '#475569', label: 'Sắt đồng chất' },
];

export const DensitySimulator: React.FC = () => {
  const [selectedMat, setSelectedMat] = useState<BlockMaterial>(MATERIALS[0]);
  const [dimA, setDimA] = useState<number>(4); // cm
  const [dimB, setDimB] = useState<number>(3); // cm
  const [dimC, setDimC] = useState<number>(2); // cm

  const [isOnScale, setIsOnScale] = useState<boolean>(false);
  const [isRulerAligned, setIsRulerAligned] = useState<boolean>(false);
  const [userVol, setUserVol] = useState<string>('');
  const [userDensity, setUserDensity] = useState<string>('');
  const [feedback, setFeedback] = useState<string | null>(null);

  // Exact calculations
  const volume = dimA * dimB * dimC; // cm3
  const mass = Number((volume * selectedMat.density).toFixed(1)); // g
  const actualDensity = Number((mass / volume).toFixed(2)); // g/cm3

  const handleCheckAnswers = () => {
    const volNum = parseFloat(userVol);
    const denNum = parseFloat(userDensity);

    if (isNaN(volNum) || isNaN(denNum)) {
      setFeedback('Vui lòng nhập đầy đủ giá trị thể tích V và khối lượng riêng D.');
      return;
    }

    const isVolCorrect = Math.abs(volNum - volume) < 0.1;
    const isDenCorrect = Math.abs(denNum - actualDensity) < 0.05;

    if (isVolCorrect && isDenCorrect) {
      setFeedback('CHÍNH XÁC 100%! Bạn đã tính đúng Thể tích V và Khối lượng riêng D theo công thức SGK D = m/V.');
    } else {
      let msg = 'Chưa chính xác: ';
      if (!isVolCorrect) msg += `Thể tích V thực tế = ${volume} cm³. `;
      if (!isDenCorrect) msg += `Khối lượng riêng D thực tế = ${actualDensity} g/cm³.`;
      setFeedback(msg);
    }
  };

  const handleReset = () => {
    setIsOnScale(false);
    setIsRulerAligned(false);
    setUserVol('');
    setUserDensity('');
    setFeedback(null);
  };

  return (
    <div className="bg-slate-900 text-slate-100 p-6 rounded-2xl border border-slate-700 shadow-2xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-700 pb-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-emerald-500/20 text-emerald-400 text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-500/30">
              Mô phỏng Thí nghiệm Ảo #1
            </span>
            <span className="text-slate-400 text-sm">SGK KHTN 8 - Trang 59</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1">Xác định Khối lượng riêng của Khối hình hộp chữ nhật</h3>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium rounded-lg border border-slate-600 transition-colors"
        >
          <RefreshCw className="w-4 h-4" /> Làm lại
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Interactive Settings & Controls */}
        <div className="space-y-5 bg-slate-800/60 p-5 rounded-xl border border-slate-700">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              1. Chọn Mẫu vật liệu (SGK)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {MATERIALS.map((mat) => (
                <button
                  key={mat.name}
                  onClick={() => {
                    setSelectedMat(mat);
                    setIsOnScale(false);
                    setFeedback(null);
                  }}
                  className={`p-2.5 rounded-lg border text-xs font-bold transition-all flex flex-col items-center gap-1 ${
                    selectedMat.name === mat.name
                      ? 'border-amber-500 bg-amber-500/10 text-amber-300 shadow-md'
                      : 'border-slate-700 bg-slate-800 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <div className="w-5 h-5 rounded shadow-inner" style={{ backgroundColor: mat.color }} />
                  <span>{mat.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              2. Kích thước cạnh (a x b x c)
            </label>
            <div className="space-y-3 bg-slate-900/80 p-3.5 rounded-lg border border-slate-700/80">
              <div>
                <div className="flex justify-between text-xs text-slate-300 mb-1">
                  <span>Chiều dài a:</span>
                  <span className="font-bold text-amber-400">{dimA} cm</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="10"
                  value={dimA}
                  onChange={(e) => {
                    setDimA(Number(e.target.value));
                    setFeedback(null);
                  }}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-slate-300 mb-1">
                  <span>Chiều rộng b:</span>
                  <span className="font-bold text-amber-400">{dimB} cm</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="8"
                  value={dimB}
                  onChange={(e) => {
                    setDimB(Number(e.target.value));
                    setFeedback(null);
                  }}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-slate-300 mb-1">
                  <span>Chiều cao c:</span>
                  <span className="font-bold text-amber-400">{dimC} cm</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="6"
                  value={dimC}
                  onChange={(e) => {
                    setDimC(Number(e.target.value));
                    setFeedback(null);
                  }}
                  className="w-full accent-amber-500"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-700">
            <button
              onClick={() => setIsRulerAligned(!isRulerAligned)}
              className={`w-full py-2.5 px-4 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 border transition-all ${
                isRulerAligned
                  ? 'bg-blue-600/30 border-blue-500 text-blue-300'
                  : 'bg-slate-700 hover:bg-slate-600 border-slate-600 text-white'
              }`}
            >
              <Ruler className="w-4 h-4" />
              {isRulerAligned ? 'Đang ướm Thước thẳng' : 'Ướm Thước thẳng đo cạnh'}
            </button>

            <button
              onClick={() => setIsOnScale(!isOnScale)}
              className={`w-full py-2.5 px-4 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 border transition-all ${
                isOnScale
                  ? 'bg-emerald-600/30 border-emerald-500 text-emerald-300'
                  : 'bg-amber-600 hover:bg-amber-500 border-amber-500 text-white shadow-lg'
              }`}
            >
              <Scale className="w-4 h-4" />
              {isOnScale ? 'Nhấc khối gỗ khỏi Cân' : 'Đặt khối gỗ lên Cân điện tử'}
            </button>
          </div>
        </div>

        {/* Middle Column: Interactive Visual Canvas */}
        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 flex flex-col justify-between items-center relative min-h-[340px] overflow-hidden">
          <div className="w-full flex justify-between items-center text-xs text-slate-400 border-b border-slate-800 pb-2">
            <span>BÀN THÍ NGHIỆM VẬT LÝ</span>
            <span className="text-amber-400 font-mono font-bold">{selectedMat.label}</span>
          </div>

          {/* Interactive Lab Stage Visual */}
          <div className="w-full flex-1 flex flex-col items-center justify-center relative my-4">
            {/* The 3D Block representation */}
            {!isOnScale && (
              <div
                className="relative rounded shadow-2xl transition-all duration-300 border-2 border-white/20 flex items-center justify-center cursor-pointer hover:scale-105"
                style={{
                  width: `${dimA * 18}px`,
                  height: `${dimB * 14}px`,
                  backgroundColor: selectedMat.color,
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5), inset 0 2px 4px rgba(255, 255, 255, 0.3)',
                }}
              >
                <span className="text-xs font-extrabold text-white bg-black/40 px-2 py-0.5 rounded backdrop-blur-sm">
                  {dimA} × {dimB} × {dimC} cm
                </span>
              </div>
            )}

            {/* Scale Instrument */}
            <div className="w-64 flex flex-col items-center mt-auto">
              {/* Pan of the scale */}
              <div className="w-52 h-4 bg-slate-400 rounded-t-lg border-t-2 border-white shadow-inner flex items-center justify-center relative">
                {isOnScale && (
                  <div
                    className="absolute bottom-full rounded mb-0.5 transition-all duration-500 flex items-center justify-center border border-white/30"
                    style={{
                      width: `${dimA * 14}px`,
                      height: `${dimB * 10}px`,
                      backgroundColor: selectedMat.color,
                    }}
                  >
                    <span className="text-[10px] font-bold text-white bg-black/40 px-1 rounded">
                      {dimA}×{dimB}×{dimC}
                    </span>
                  </div>
                )}
              </div>
              {/* Scale Base */}
              <div className="w-60 h-24 bg-gradient-to-b from-slate-700 to-slate-800 rounded-b-xl border border-slate-600 shadow-2xl flex flex-col items-center justify-center p-3">
                {/* Scale LED Display */}
                <div className="bg-black/90 px-6 py-1.5 rounded-lg border border-emerald-500/50 shadow-inner flex items-baseline gap-1">
                  <span className="text-2xl font-mono font-extrabold text-emerald-400 tracking-wider">
                    {isOnScale ? mass.toFixed(1) : '0.0'}
                  </span>
                  <span className="text-xs font-mono text-emerald-500">g</span>
                </div>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest mt-2 font-semibold">
                  CÂN ĐIỆN TỬ (0.1g)
                </span>
              </div>
            </div>

            {/* Overlaid Ruler if activated */}
            {isRulerAligned && (
              <div className="absolute top-2 left-4 right-4 bg-amber-200/90 text-amber-950 p-2 rounded border border-amber-400 shadow-xl backdrop-blur-sm flex flex-col items-center text-xs">
                <div className="flex justify-between w-full font-mono font-bold border-b border-amber-800 pb-1 mb-1">
                  <span>0 cm</span>
                  <span>2 cm</span>
                  <span>4 cm</span>
                  <span>6 cm</span>
                  <span>8 cm</span>
                  <span>10 cm</span>
                </div>
                <div className="text-[11px] font-semibold text-amber-900">
                  Thước thẳng đo kích thước cạnh a = {dimA}cm, b = {dimB}cm, c = {dimC}cm
                </div>
              </div>
            )}
          </div>

          <div className="w-full text-center text-xs text-slate-400 italic">
            * Kéo thanh trượt để thay đổi kích thước. Bấm Đặt lên cân để đo khối lượng.
          </div>
        </div>

        {/* Right Column: Data Calculation & Verification Table */}
        <div className="space-y-4 bg-slate-800/60 p-5 rounded-xl border border-slate-700 flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Info className="w-4 h-4" /> Bảng Số liệu Thí nghiệm
            </h4>

            <div className="bg-slate-900 rounded-lg p-3 border border-slate-700 text-xs space-y-2 mb-4">
              <div className="flex justify-between border-b border-slate-800 pb-1">
                <span className="text-slate-400">Khối lượng m (từ Cân):</span>
                <span className="font-mono font-bold text-emerald-400">
                  {isOnScale ? `${mass} g` : 'Chưa cân'}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-1">
                <span className="text-slate-400">Các cạnh a, b, c:</span>
                <span className="font-mono font-bold text-amber-300">
                  {dimA}cm, {dimB}cm, {dimC}cm
                </span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-slate-400">Công thức thể tích:</span>
                <span className="font-mono text-slate-300">V = a × b × c</span>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Nhập Thể tích V tính được (cm³):
                </label>
                <input
                  type="number"
                  placeholder="Ví dụ: 24"
                  value={userVol}
                  onChange={(e) => setUserVol(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-sm text-white focus:border-amber-500 focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Nhập Khối lượng riêng D = m/V (g/cm³):
                </label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="Ví dụ: 0.8"
                  value={userDensity}
                  onChange={(e) => setUserDensity(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-sm text-white focus:border-amber-500 focus:outline-none font-mono"
                />
              </div>

              <button
                onClick={handleCheckAnswers}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-lg shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-4 h-4" /> Kiểm tra Kết quả
              </button>
            </div>
          </div>

          {feedback && (
            <div
              className={`p-3.5 rounded-lg border text-xs leading-relaxed font-medium ${
                feedback.startsWith('CHÍNH XÁC')
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                  : 'bg-amber-500/20 border-amber-500/40 text-amber-200'
              }`}
            >
              {feedback}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
