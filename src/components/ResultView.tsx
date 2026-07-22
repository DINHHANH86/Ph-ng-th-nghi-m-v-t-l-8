import React, { useState } from 'react';
import { ScreenType, SavedPrompt } from '../types';
import {
  Copy,
  Check,
  Download,
  ClipboardCheck,
  Play,
  Code2,
  Sparkles,
  ArrowLeft,
  Terminal,
  Maximize2
} from 'lucide-react';

interface ResultViewProps {
  onNavigate: (screen: ScreenType) => void;
  promptData: SavedPrompt | null;
  onShowToast: (msg: string, type: 'info' | 'success' | 'warning' | 'danger') => void;
}

export const ResultView: React.FC<ResultViewProps> = ({
  onNavigate,
  promptData,
  onShowToast,
}) => {
  const [copied, setCopied] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'prompt' | 'simCode'>('prompt');
  const [isGeneratingSim, setIsGeneratingSim] = useState<boolean>(false);
  const [generatedHtml, setGeneratedHtml] = useState<string>(promptData?.simCode || '');

  if (!promptData) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center max-w-md mx-auto space-y-4 font-mono text-[#c9d1d9]">
        <div className="w-12 h-12 rounded bg-[#161b22] text-blue-400 border border-[#30363d] flex items-center justify-center text-xl shadow-xl">
          <Terminal className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-bold uppercase text-white tracking-wider">CHƯA CÓ KẾT QUẢ CÂU LỆNH</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Vui lòng tạo câu lệnh từ trình thiết kế hoặc chọn từ thư viện.
          </p>
        </div>
        <button
          onClick={() => onNavigate('experiments')}
          className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-mono font-bold text-xs rounded border border-blue-500 transition-colors"
        >
          CHỌN BÀI THÍ NGHIỆM
        </button>
      </div>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(promptData.text).then(() => {
      setCopied(true);
      onShowToast('Đã sao chép toàn bộ nội dung câu lệnh vào Khay nhớ tạm!', 'success');
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([promptData.text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Prompt_Physics8_${promptData.expId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    onShowToast('Đã tải xuống tệp Prompt .txt thành công!', 'info');
  };

  const handleGenerateSimCode = async () => {
    setIsGeneratingSim(true);
    setActiveTab('simCode');

    try {
      const res = await fetch('/api/gemini/generate-sim-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          promptText: promptData.text,
          experimentTitle: promptData.experimentTitle,
        }),
      });

      const data = await res.json();
      if (data.success && data.htmlCode) {
        setGeneratedHtml(data.htmlCode);
        promptData.simCode = data.htmlCode;
        onShowToast('Đã lập trình mô phỏng HTML5 thí nghiệm qua AI thành công!', 'success');
      } else {
        onShowToast('Không thể tạo mã mô phỏng. Vui lòng thử lại.', 'danger');
      }
    } catch (err) {
      console.error('Error generating simulation code:', err);
      onShowToast('Lỗi khi kết nối máy chủ Gemini AI.', 'danger');
    } finally {
      setIsGeneratingSim(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4 py-2 font-mono text-[#c9d1d9]">
      {/* Top Header Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#0d1117] p-4 rounded-lg border border-[#30363d] shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded">
              {promptData.bookSeries}
            </span>
            <span className="text-xs text-gray-500">{promptData.date}</span>
          </div>
          <h2 className="text-base font-bold text-white mt-1 font-sans">{promptData.title}</h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onNavigate('validation')}
            className="px-3.5 py-1.5 bg-green-600 hover:bg-green-700 text-white font-bold text-xs rounded border border-green-500 transition-all flex items-center gap-1.5"
          >
            <ClipboardCheck className="w-3.5 h-3.5" /> BÁO CÁO KIỂM ĐỊNH
          </button>

          <button
            onClick={handleCopy}
            className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded border border-blue-500 transition-all flex items-center gap-1.5"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'ĐÃ SAO CHÉP' : 'SAO CHÉP PROMPT'}</span>
          </button>

          <button
            onClick={handleDownloadTxt}
            className="px-3 py-1.5 bg-[#161b22] hover:bg-[#21262d] text-gray-300 text-xs font-bold rounded border border-[#30363d] transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" /> .TXT
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#30363d] gap-1">
        <button
          onClick={() => setActiveTab('prompt')}
          className={`px-4 py-2 text-xs font-bold rounded-t transition-all flex items-center gap-2 border-t border-x ${
            activeTab === 'prompt'
              ? 'bg-[#0d1117] text-blue-400 border-[#30363d] border-b-[#0d1117] -mb-px'
              : 'text-gray-400 border-transparent hover:text-white'
          }`}
        >
          <Code2 className="w-3.5 h-3.5" /> Nội dung Prompt (15 mục tiêu chuẩn)
        </button>

        <button
          onClick={() => {
            if (!generatedHtml) handleGenerateSimCode();
            else setActiveTab('simCode');
          }}
          className={`px-4 py-2 text-xs font-bold rounded-t transition-all flex items-center gap-2 border-t border-x ${
            activeTab === 'simCode'
              ? 'bg-[#0d1117] text-green-400 border-[#30363d] border-b-[#0d1117] -mb-px'
              : 'text-gray-400 border-transparent hover:text-white'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-green-400" />
          <span>Mô phỏng HTML5 sinh bởi AI</span>
          {generatedHtml && (
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          )}
        </button>
      </div>

      {/* Content Box */}
      {activeTab === 'prompt' ? (
        <div className="bg-[#0d1117] rounded-lg border border-[#30363d] shadow-xl overflow-hidden flex flex-col">
          <div className="bg-[#161b22] px-4 py-2 flex items-center justify-between border-b border-[#30363d] text-xs text-gray-400 font-mono">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block" />
              <span className="ml-2 font-bold text-gray-300">prompt_v1.txt</span>
            </div>
            <span>Khóa nguồn SGK KHTN 8</span>
          </div>

          <pre className="p-5 text-xs text-gray-300 font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto max-h-[600px] selection:bg-blue-600 selection:text-white">
            {promptData.text}
          </pre>
        </div>
      ) : (
        /* Interactive Simulation Live Sandbox */
        <div className="bg-[#0d1117] rounded-lg border border-[#30363d] shadow-xl overflow-hidden flex flex-col min-h-[500px]">
          <div className="bg-[#161b22] px-4 py-2 flex items-center justify-between border-b border-[#30363d] text-xs text-gray-300 font-medium">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-green-400" />
              <span>Thí nghiệm Ảo HTML5 Interactive (Khởi chạy trực tiếp)</span>
            </div>

            <button
              onClick={handleGenerateSimCode}
              disabled={isGeneratingSim}
              className="px-2.5 py-1 bg-[#21262d] hover:bg-[#30363d] text-gray-200 text-xs font-bold rounded border border-[#30363d] transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>Tạo lại mô phỏng</span>
            </button>
          </div>

          {isGeneratingSim ? (
            <div className="flex-1 flex flex-col items-center justify-center p-12 space-y-4">
              <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
              <div className="text-center space-y-1">
                <h4 className="text-xs font-bold text-white">Gemini AI đang viết mã HTML5 Simulation...</h4>
                <p className="text-[11px] text-gray-400 max-w-sm">
                  Lập trình ứng dụng thí nghiệm đơn file chạy ngay với Canvas/SVG và âm thanh Web Audio.
                </p>
              </div>
            </div>
          ) : generatedHtml ? (
            <iframe
              title="Physics Simulation Preview"
              srcDoc={generatedHtml}
              className="w-full h-[580px] bg-white border-0"
            />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-12 space-y-4 text-center">
              <p className="text-xs text-gray-400">
                Bấm nút "Tạo lại mô phỏng" để Gemini sinh trực tiếp ứng dụng thí nghiệm ảo từ câu lệnh này.
              </p>
              <button
                onClick={handleGenerateSimCode}
                className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white font-bold text-xs rounded border border-green-500 transition-all"
              >
                TẠO MÃ MÔ PHỎNG NGAY
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
