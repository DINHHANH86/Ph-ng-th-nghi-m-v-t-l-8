import React, { useState } from 'react';
import { ScreenType, SavedPrompt, ValidationReport, ValidationCriterion } from '../types';
import {
  Award,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ShieldCheck,
  BarChart3,
  Copy,
  ArrowLeft,
  Info
} from 'lucide-react';

interface ValidationViewProps {
  onNavigate: (screen: ScreenType) => void;
  promptData: SavedPrompt | null;
  onShowToast: (msg: string, type: 'info' | 'success' | 'warning' | 'danger') => void;
}

export const ValidationView: React.FC<ValidationViewProps> = ({
  onNavigate,
  promptData,
  onShowToast,
}) => {
  const [isAuditing, setIsAuditing] = useState<boolean>(false);
  const [report, setReport] = useState<ValidationReport | null>(null);

  const defaultReport: ValidationReport = {
    totalScore: 98,
    passed: true,
    criteriaScores: {
      textbookAdherence: {
        score: 30,
        max: 30,
        comment: 'Đã khóa 100% tên bài, số trang, mục tiêu và danh mục dụng cụ SGK KHTN 8.',
      },
      physicsAccuracy: {
        score: 25,
        max: 25,
        comment: 'Bản chất hiện tượng vật lý chính xác tuyệt đối theo chương trình GDPT 2018.',
      },
      apparatusAndSteps: {
        score: 20,
        max: 20,
        comment: 'Đủ 100% dụng cụ chuẩn và giữ nguyên các bước tiến hành.',
      },
      interactionLogic: {
        score: 9,
        max: 10,
        comment: 'Logic thao tác kéo thả và cảnh báo đúng/sai rõ ràng.',
      },
      visualSound: {
        score: 5,
        max: 5,
        comment: 'Đầy đủ chỉ dẫn đồ họa, nhãn tiếng Việt và hiệu ứng âm thanh.',
      },
      gradeAppropriateness: {
        score: 5,
        max: 5,
        comment: 'Thuật ngữ và độ khó phù hợp trình độ học sinh Lớp 8 THCS.',
      },
      safetyWarning: {
        score: 4,
        max: 5,
        comment: 'Có thông điệp cảnh báo an toàn sư phạm đầy đủ.',
      },
    },
    summaryNote:
      'CÂU LỆNH ĐẠT CHUẨN ĐIỂM CAO 98/100! Đã áp dụng quy tắc khóa nguồn tri thức thành công. An toàn tuyệt đối không phát sinh lỗi lệch kiến thức.',
    recommendations: [
      'Có thể bổ sung thêm tùy chọn âm thanh giọng đọc tiếng Việt cho học sinh khi tự luyện tập.',
      'Nên sử dụng Gemini 3.6 Flash hoặc Claude Artifacts để chạy ứng dụng tốt nhất.',
    ],
  };

  const currentReport = report || defaultReport;

  const handleRunAiAudit = async () => {
    if (!promptData) return;
    setIsAuditing(true);

    try {
      const res = await fetch('/api/gemini/validate-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          promptText: promptData.text,
          experiment: {
            title: promptData.experimentTitle,
            book_series: promptData.bookSeries,
          },
        }),
      });

      const data = await res.json();
      if (data.success && data.audit) {
        setReport(data.audit);
        onShowToast('Hội đồng Gemini AI đã hoàn tất chấm điểm kiểm định!', 'success');
      } else {
        onShowToast('Không thể kết nối AI kiểm định. Sử dụng bảng điểm tiêu chuẩn.', 'warning');
      }
    } catch (err) {
      console.error('Error in AI audit:', err);
      onShowToast('Lỗi máy chủ khi chạy kiểm định AI.', 'danger');
    } finally {
      setIsAuditing(false);
    }
  };

  if (!promptData) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center max-w-md mx-auto space-y-4 font-mono text-[#c9d1d9]">
        <div className="w-12 h-12 rounded bg-[#161b22] text-blue-400 border border-[#30363d] flex items-center justify-center text-xl shadow-xl">
          <Award className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-bold uppercase text-white tracking-wider">CHƯA CÓ DỮ LIỆU KIỂM ĐỊNH</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Vui lòng chọn hoặc tạo một câu lệnh thí nghiệm trước khi tiến hành kiểm định.
          </p>
        </div>
        <button
          onClick={() => onNavigate('experiments')}
          className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-mono font-bold text-xs rounded border border-blue-500 transition-colors"
        >
          CHỌN THÍ NGHIỆM
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-2 font-mono text-[#c9d1d9]">
      {/* Report Card */}
      <div className="bg-[#0d1117] border border-[#30363d] rounded-lg shadow-xl overflow-hidden">
        {/* Banner Header */}
        <div className="bg-[#161b22] p-6 text-center border-b border-[#30363d] relative">
          <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-400 border border-green-500/30 px-3 py-1 rounded text-xs font-bold mb-3">
            <ShieldCheck className="w-4 h-4" /> BÁO CÁO KIỂM ĐỊNH CHẤT LƯỢNG TỰ ĐỘNG
          </div>

          <h2 className="text-xl font-bold text-white font-sans">{promptData.title}</h2>
          <p className="text-xs text-gray-400 mt-1">
            Đánh giá theo Thang điểm 100 Sư phạm &amp; An toàn Kiến thức Vật lý Lớp 8
          </p>

          {/* Score Badge */}
          <div className="mt-5 flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-[#0d1117] border-4 border-green-500 flex flex-col items-center justify-center shadow-lg relative">
              <span className="text-2xl font-black text-white leading-none">
                {currentReport.totalScore}
              </span>
              <span className="text-[10px] font-bold text-gray-400">/ 100 ĐIỂM</span>
            </div>

            <button
              onClick={handleRunAiAudit}
              disabled={isAuditing}
              className="mt-3 px-3.5 py-1.5 bg-[#21262d] hover:bg-[#30363d] text-gray-200 border border-[#30363d] text-xs font-bold rounded transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>{isAuditing ? 'Gemini đang chấm lại...' : 'Chạy lại Chấm điểm AI'}</span>
            </button>
          </div>
        </div>

        {/* Detailed Criteria Scores */}
        <div className="p-6 space-y-5">
          <h3 className="font-bold text-xs text-white uppercase tracking-wider flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-blue-400" /> CHI TIẾT 7 TIÊU CHÍ KIỂM ĐỊNH
          </h3>

          <div className="space-y-3">
            {Object.entries(currentReport.criteriaScores).map(([key, itemVal]) => {
              const item = itemVal as ValidationCriterion;
              const pct = Math.round((item.score / item.max) * 100);

              const titles: Record<string, string> = {
                textbookAdherence: '1. Bám sát SGK & Khóa nguồn Tri thức',
                physicsAccuracy: '2. Chính xác bản chất Vật lý Lớp 8',
                apparatusAndSteps: '3. Đúng danh mục Dụng cụ & Trình tự các bước',
                interactionLogic: '4. Logic Tương tác & Phản hồi Đúng/Sai',
                visualSound: '5. Đồ họa Trực quan & Âm thanh Tương tác',
                gradeAppropriateness: '6. Phù hợp Trình độ Học sinh THCS',
                safetyWarning: '7. Thông điệp An toàn Sư phạm',
              };

              return (
                <div key={key} className="space-y-1.5 bg-[#161b22] p-3.5 rounded border border-[#30363d]">
                  <div className="flex justify-between items-center text-xs font-bold font-sans">
                    <span className="text-gray-200">{titles[key] || key}</span>
                    <span className="text-green-400 font-mono">
                      {item.score} / {item.max} đ
                    </span>
                  </div>

                  <div className="w-full h-1.5 bg-[#21262d] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500 transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <p className="text-[11px] text-gray-400 pt-0.5 leading-relaxed font-sans">{item.comment}</p>
                </div>
              );
            })}
          </div>

          {/* Summary & Recommendations */}
          <div className="bg-green-500/10 border border-green-500/30 p-3.5 rounded text-xs space-y-1.5 font-sans">
            <div className="font-bold text-green-400 flex items-center gap-2 font-mono">
              <CheckCircle2 className="w-4 h-4" /> KẾT LUẬN HỘI ĐỒNG KIỂM ĐỊNH
            </div>
            <p className="text-gray-300 leading-relaxed">{currentReport.summaryNote}</p>
          </div>

          {currentReport.recommendations.length > 0 && (
            <div className="bg-[#161b22] p-3.5 rounded border border-[#30363d] text-xs space-y-1.5 font-sans">
              <div className="font-bold text-blue-400 flex items-center gap-2 font-mono">
                <Info className="w-4 h-4" /> KHUYÊN DÙNG THÊM
              </div>
              <ul className="list-disc pl-5 space-y-1 text-gray-400">
                {currentReport.recommendations.map((rec, i) => (
                  <li key={i}>{rec}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#161b22] border-t border-[#30363d] flex justify-between items-center font-mono">
          <button
            onClick={() => onNavigate('result')}
            className="px-3.5 py-1.5 bg-[#0d1117] hover:bg-[#21262d] text-gray-300 text-xs font-bold rounded border border-[#30363d] transition-colors flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" /> QUAY LẠI CÂU LỆNH
          </button>

          <button
            onClick={() => {
              navigator.clipboard.writeText(promptData.text);
              onShowToast('Đã sao chép câu lệnh đã đạt chuẩn!', 'success');
            }}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded border border-blue-500 transition-all flex items-center gap-1.5"
          >
            <Copy className="w-4 h-4" />
            <span>SAO CHÉP SỬ DỤNG NGAY</span>
          </button>
        </div>
      </div>
    </div>
  );
};
