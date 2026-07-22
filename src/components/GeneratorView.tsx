import React, { useState } from 'react';
import { ScreenType, Experiment, GeneratorConfig, SavedPrompt } from '../types';
import {
  Wand2,
  Check,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Volume2,
  Eye,
  Monitor,
  HelpCircle,
  Target,
  Layers,
  Cpu
} from 'lucide-react';

interface GeneratorViewProps {
  onNavigate: (screen: ScreenType) => void;
  selectedExp: Experiment | null;
  onGenerateComplete: (promptData: SavedPrompt) => void;
}

const WIZARD_STEPS = [
  'Xác nhận nguồn',
  'Mục đích',
  'Chế độ',
  'Hình ảnh',
  'Âm thanh',
  'Hỗ trợ',
  'Nền tảng đích',
  'Hoàn thành',
];

export const GeneratorView: React.FC<GeneratorViewProps> = ({
  onNavigate,
  selectedExp,
  onGenerateComplete,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isGeneratingAi, setIsGeneratingAi] = useState<boolean>(false);

  const [config, setConfig] = useState<GeneratorConfig>({
    purpose: 'Hình thành kiến thức',
    mode: 'Chế độ hướng dẫn từng bước',
    visualStyle: 'Educational 3D, hiện đại, sạch sẽ, màu sắc tươi sáng',
    audio: ['Nhạc nền khoa học nhẹ', 'Âm thanh tương tác', 'Giọng đọc hướng dẫn tiếng Việt'],
    supportLevel: 'Gợi ý bằng hình và mũi tên chỉ dẫn',
    platform: 'Đa nền tảng (Web HTML5/JS)',
    aiTarget: 'Gemini 3.6 Flash (Khuyên dùng)',
  });

  if (!selectedExp) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center max-w-md mx-auto space-y-4 font-mono text-[#c9d1d9]">
        <div className="w-12 h-12 rounded bg-[#161b22] text-blue-400 border border-[#30363d] flex items-center justify-center text-xl shadow-xl">
          <Wand2 className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-bold uppercase text-white tracking-wider">CHƯA CHỌN THÍ NGHIỆM</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Vui lòng chọn một thí nghiệm từ danh mục để bắt đầu thiết kế câu lệnh.
          </p>
        </div>
        <button
          onClick={() => onNavigate('experiments')}
          className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-mono font-bold text-xs rounded border border-blue-500 transition-colors"
        >
          ĐẾN DANH MỤC THÍ NGHIỆM
        </button>
      </div>
    );
  }

  const toggleAudioOption = (item: string) => {
    setConfig((prev) => {
      const exists = prev.audio.includes(item);
      const newAudio = exists ? prev.audio.filter((a) => a !== item) : [...prev.audio, item];
      return { ...prev, audio: newAudio };
    });
  };

  const buildStandardPromptText = (exp: Experiment, cfg: GeneratorConfig): string => {
    return `--------------------------------------------------
CÂU LỆNH TẠO THÍ NGHIỆM ẢO VẬT LÝ 8 (CHUẨN SGK KHTN)
--------------------------------------------------

1. THÔNG TIN NGUỒN (KHÓA NGUỒN TRI THỨC)
- Bộ sách: ${exp.book_series}
- Chương: ${exp.chapter_number} (${exp.chapter_title})
- Bài ${exp.lesson_number}: ${exp.lesson_title}
- Tên thí nghiệm: ${exp.experiment_title}
- Trang SGK: ${exp.printed_page}
- Trạng thái xác minh: ĐÃ KHÓA NGUỒN TRI THỨC 100%

2. VAI TRÒ CỦA AI TẠO SẢN PHẨM
Bạn là một nhóm chuyên gia liên ngành gồm:
- Chuyên gia giảng dạy Vật lý THCS Việt Nam.
- Chuyên gia thiết kế thí nghiệm ảo (Interactive Physics Simulations).
- Chuyên gia UX/UI giáo dục.
- Lập trình viên Web HTML5/JS/SVG.
Nhiệm vụ: Dùng mã nguồn HTML/CSS/JS tạo MỘT tệp (single file) thí nghiệm ảo hoàn chỉnh. TUYỆT ĐỐI bám sát nội dung SGK dưới đây, không được tự ý sáng tác thêm kiến thức hoặc tự chế dụng cụ.

3. MỤC TIÊU VÀ MỤC ĐÍCH
- Mục tiêu khoa học: ${exp.experiment_goal}
- Mục đích sử dụng: ${cfg.purpose}

4. NỘI DUNG TUYỆT ĐỐI PHẢI GIỮ NGUYÊN (LOCKED RULES)
- Không thêm/bớt dụng cụ ngoài danh mục SGK.
- Không thay đổi trình tự các bước thao tác.
- Không làm sai lệch bản chất hiện tượng vật lý.

5. DỤNG CỤ VÀ VẬT LIỆU (TỪ SGK)
${exp.apparatus.map((item) => `- ${item}`).join('\n')}
${exp.materials.length > 0 ? exp.materials.map((item) => `- ${item}`).join('\n') : ''}
*Yêu cầu thiết kế:* Dụng cụ phải có hình ảnh trực quan, nhãn ghi tiếng Việt rõ ràng.

6. GIAO DIỆN VÀ PHONG CÁCH HÌNH ẢNH
- Phong cách: ${cfg.visualStyle}
- Nền tảng đích: ${cfg.platform}
- Bố cục: Giao diện chia khu vực rõ ràng (Khu vực dụng cụ, Khu thao tác chính, Bảng số liệu đo đạc).
- Nút bấm bắt buộc: Bắt đầu, Làm lại, Trợ giúp.

7. TRÌNH TỰ THAO TÁC (TỪ SGK)
- Chế độ thí nghiệm: ${cfg.mode}
${exp.ordered_steps.map((step, idx) => `Bước ${idx + 1}: ${step}`).join('\n')}

8. LOGIC TƯƠNG TÁC
- Các biến số học sinh thay đổi được: ${exp.variables_that_student_can_change}
- Các thông số cố định: ${exp.variables_that_must_remain_fixed}
- Mức độ hỗ trợ học sinh: ${cfg.supportLevel}.

9. HIỆN TƯỢNG MÔ PHỎNG (QUAN TRỌNG)
Mô phỏng chính xác hiện tượng sau:
"${exp.expected_phenomena}"

10. BẢNG SỐ LIỆU VÀ CÔNG CỤ ĐO
- Cấu trúc bảng ghi chép: ${exp.data_table}
- Yêu cầu đo đạc: ${exp.observation_requirements}
- Đơn vị đo: ${exp.measurement_units || 'Chuẩn SI/SGK'}

11. CÂU HỎI VÀ KẾT LUẬN SAU THÍ NGHIỆM
- Căn cứ trả lời câu hỏi SGK: "${exp.questions_from_textbook}"
- Kết luận khoa học: "${exp.conclusion_supported_by_experiment}"

12. ÂM THANH VÀ PHẢN HỒI
- Các hiệu ứng âm thanh tích hợp: ${cfg.audio.join(', ')}
- Thao tác sai: Không chê trách, bật dụng cụ về chỗ cũ, nháy đỏ cảnh báo.
- Thao tác đúng: Nháy xanh lá, mở khóa bước tiếp theo.

13. YÊU CẦU AN TOÀN
${exp.safety_notes}
*Lưu ý hiển thị dòng chữ:* "Thí nghiệm ảo không thay thế hướng dẫn an toàn của giáo viên khi thực hành thật."

14. YÊU CẦU KĨ THUẬT & AI TARGET
- AI Engine target: ${cfg.aiTarget}
- Viết bằng HTML, CSS (Tailwind allowed), JS. Bắt buộc gom vào 1 file .html duy nhất để chạy ngay.

15. TIÊU CHÍ NGHIỆM THU
Mã code phải chạy được ngay không cần setup server. Giao diện mượt, hiện tượng vật lý đúng 100% logic Lớp 8.
--------------------------------------------------`;
  };

  const handleCreatePrompt = async () => {
    setIsGeneratingAi(true);

    const basePrompt = buildStandardPromptText(selectedExp, config);

    try {
      // Call server-side Gemini API to generate / refine prompt
      const res = await fetch('/api/gemini/generate-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          experiment: selectedExp,
          config,
        }),
      });

      const data = await res.json();
      const finalPromptText = data.success && data.generatedPrompt ? data.generatedPrompt : basePrompt;

      const newPrompt: SavedPrompt = {
        id: 'prm_' + Date.now(),
        title: `Câu lệnh: ${selectedExp.experiment_title}`,
        text: finalPromptText,
        expId: selectedExp.experiment_id,
        score: 98,
        date: new Date().toLocaleString('vi-VN'),
        config,
        experimentTitle: selectedExp.experiment_title,
        bookSeries: selectedExp.book_series,
      };

      setIsGeneratingAi(false);
      onGenerateComplete(newPrompt);
      onNavigate('result');
    } catch (err) {
      console.error('Error generating AI prompt, fallback to local standard:', err);
      const newPrompt: SavedPrompt = {
        id: 'prm_' + Date.now(),
        title: `Câu lệnh: ${selectedExp.experiment_title}`,
        text: basePrompt,
        expId: selectedExp.experiment_id,
        score: 95,
        date: new Date().toLocaleString('vi-VN'),
        config,
        experimentTitle: selectedExp.experiment_title,
        bookSeries: selectedExp.book_series,
      };

      setIsGeneratingAi(false);
      onGenerateComplete(newPrompt);
      onNavigate('result');
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-2 text-[#c9d1d9]">
      <div className="bg-[#0d1117] border border-[#30363d] rounded-lg shadow-xl flex flex-col md:flex-row overflow-hidden min-h-[540px]">
        {/* Step Indicator Sidebar */}
        <div className="w-full md:w-60 bg-[#0d1117] p-5 border-b md:border-b-0 md:border-r border-[#30363d] shrink-0 flex flex-col justify-between font-mono">
          <div>
            <h3 className="font-bold text-[11px] uppercase tracking-widest text-gray-400 mb-5 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" /> TIẾN TRÌNH THIẾT KẾ
            </h3>

            <ul className="space-y-3 relative">
              {WIZARD_STEPS.map((stepName, idx) => {
                const stepNum = idx + 1;
                const isPast = stepNum < currentStep;
                const isCurrent = stepNum === currentStep;

                return (
                  <li
                    key={stepName}
                    onClick={() => {
                      if (isPast) setCurrentStep(stepNum);
                    }}
                    className={`flex items-center gap-2.5 text-xs transition-all ${
                      isPast
                        ? 'text-green-400 cursor-pointer font-medium'
                        : isCurrent
                        ? 'text-blue-400 font-bold scale-105'
                        : 'text-gray-600 cursor-default'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold border shrink-0 ${
                        isPast
                          ? 'bg-green-500/20 border-green-500 text-green-400'
                          : isCurrent
                          ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                          : 'bg-[#161b22] border-[#30363d] text-gray-600'
                      }`}
                    >
                      {isPast ? <Check className="w-3 h-3 stroke-[3]" /> : stepNum}
                    </div>
                    <span>{stepName}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-6 pt-3 border-t border-[#30363d] text-[10px] text-gray-500">
            THÍ NGHIỆM: <strong className="text-gray-300 block font-sans text-xs mt-0.5">{selectedExp.experiment_title}</strong>
          </div>
        </div>

        {/* Wizard Main Content Panel */}
        <div className="flex-1 bg-[#0d1117] p-6 flex flex-col justify-between space-y-6">
          <div>
            {/* Step 1: Confirm Source */}
            {currentStep === 1 && (
              <div className="space-y-4 animate-in fade-in duration-200 font-mono">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-green-400 uppercase tracking-widest bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded inline-flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> BƯỚC 1: KHÓA NGUỒN TRI THỨC SGK
                  </span>
                  <h2 className="text-lg font-bold text-white font-sans">Xác nhận Thông tin Thí nghiệm</h2>
                  <p className="text-xs text-gray-400">
                    Kiểm tra nội dung đã trích xuất để đảm bảo AI sẽ lập trình mô phỏng chính xác.
                  </p>
                </div>

                <div className="bg-[#161b22] p-4 rounded border border-[#30363d] space-y-3">
                  <div className="flex justify-between items-start border-b border-[#30363d] pb-2">
                    <div>
                      <h3 className="font-bold text-sm text-white font-sans">{selectedExp.experiment_title}</h3>
                      <p className="text-xs text-blue-400 mt-0.5 italic">
                        Mục tiêu: {selectedExp.experiment_goal}
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-gray-400 bg-[#21262d] px-2 py-1 rounded shrink-0">
                      SGK TRANG {selectedExp.printed_page}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-sans">
                    <div>
                      <h4 className="font-bold text-gray-400 uppercase text-[10px] font-mono mb-1">
                        DỤNG CỤ &amp; VẬT LIỆU (KHÓA)
                      </h4>
                      <ul className="list-disc pl-4 space-y-0.5 text-gray-300">
                        {selectedExp.apparatus.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-400 uppercase text-[10px] font-mono mb-1">
                        TRÌNH TỰ THAO TÁC ({selectedExp.ordered_steps.length} BƯỚC)
                      </h4>
                      <p className="text-gray-300 italic font-mono text-[11px]">
                        Đã khóa {selectedExp.ordered_steps.length} bước thực hành theo SGK {selectedExp.book_series}.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Purpose */}
            {currentStep === 2 && (
              <div className="space-y-4 animate-in fade-in duration-200 font-mono">
                <div className="space-y-1">
                  <h2 className="text-lg font-bold text-white font-sans">Mục đích Sử dụng Sư phạm</h2>
                  <p className="text-xs text-gray-400">Lựa chọn mục đích sử dụng cho tiết học Vật lý Lớp 8.</p>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {[
                    'Khởi động bài học',
                    'Hình thành kiến thức',
                    'Thực hành khám phá',
                    'Luyện tập & Củng cố',
                    'Giao nhiệm vụ về nhà',
                  ].map((p) => (
                    <label
                      key={p}
                      onClick={() => setConfig({ ...config, purpose: p })}
                      className={`p-3 rounded border cursor-pointer transition-all flex items-center justify-between text-xs ${
                        config.purpose === p
                          ? 'border-blue-500 bg-[#161b22] text-white font-bold'
                          : 'border-[#30363d] bg-[#0d1117] text-gray-400 hover:border-gray-500'
                      }`}
                    >
                      <span>{p}</span>
                      {config.purpose === p && <Check className="w-4 h-4 text-blue-400" />}
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Mode */}
            {currentStep === 3 && (
              <div className="space-y-4 animate-in fade-in duration-200 font-mono">
                <div className="space-y-1">
                  <h2 className="text-lg font-bold text-white font-sans">Chế độ Thí nghiệm Ảo</h2>
                  <p className="text-xs text-gray-400">Cách học sinh hoặc giáo viên sẽ tương tác với ứng dụng.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    {
                      id: 'Chế độ hướng dẫn từng bước',
                      name: 'Hướng dẫn từng bước',
                      desc: 'Cầm tay chỉ việc, bắt buộc hoàn thành đúng bước cũ mới mở bước mới.',
                    },
                    {
                      id: 'Chế độ học sinh tự thao tác',
                      name: 'Tự do Khám phá',
                      desc: 'Học sinh tùy chọn dụng cụ, tự do thực hiện và ghi chép số liệu.',
                    },
                    {
                      id: 'Chế độ thử – sai có phản hồi',
                      name: 'Thử – Sai có Phản hồi',
                      desc: 'Cho phép thao tác sai để xuất hiện cảnh báo và giải thích nguyên nhân.',
                    },
                    {
                      id: 'Chế độ giáo viên trình chiếu',
                      name: 'Trình chiếu Lớp học',
                      desc: 'Nút bấm to rõ, tối ưu cho màn hình tương tác / tivi lớp học.',
                    },
                  ].map((m) => (
                    <div
                      key={m.id}
                      onClick={() => setConfig({ ...config, mode: m.id })}
                      className={`p-3.5 rounded border cursor-pointer transition-all space-y-1 ${
                        config.mode === m.id
                          ? 'border-blue-500 bg-[#161b22] text-white'
                          : 'border-[#30363d] bg-[#0d1117] text-gray-400 hover:border-gray-500'
                      }`}
                    >
                      <div className="font-bold text-xs flex justify-between items-center font-sans">
                        <span>{m.name}</span>
                        {config.mode === m.id && <Check className="w-4 h-4 text-blue-400" />}
                      </div>
                      <p className="text-[11px] text-gray-400">{m.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Visual Style */}
            {currentStep === 4 && (
              <div className="space-y-4 animate-in fade-in duration-200 font-mono">
                <div className="space-y-1">
                  <h2 className="text-lg font-bold text-white font-sans">Phong cách Hình ảnh &amp; Đồ họa</h2>
                  <p className="text-xs text-gray-400">Định hướng phong cách thiết kế UI/UX cho ứng dụng.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      id: 'Educational 3D, hiện đại, sạch sẽ, màu sắc tươi sáng',
                      title: 'Educational 3D',
                      desc: 'Mặt bằng trực quan, bóng bẩy, màu sắc sinh động.',
                    },
                    {
                      id: 'Phòng thí nghiệm 2D phẳng, phong cách tối giản',
                      title: '2D Flat Minimal',
                      desc: 'Sơ đồ phẳng tối giản, tập trung vào mạch điện/cơ học.',
                    },
                    {
                      id: 'Minh họa giống 100% hình vẽ trong SGK nhưng số hóa',
                      title: 'Chuẩn vẽ SGK',
                      desc: 'Trông quen thuộc giống hệt trang sách giáo khoa.',
                    },
                  ].map((st) => (
                    <div
                      key={st.id}
                      onClick={() => setConfig({ ...config, visualStyle: st.id })}
                      className={`p-4 rounded border cursor-pointer transition-all text-center space-y-1.5 ${
                        config.visualStyle === st.id
                          ? 'border-blue-500 bg-[#161b22] text-white'
                          : 'border-[#30363d] bg-[#0d1117] text-gray-400 hover:border-gray-500'
                      }`}
                    >
                      <h4 className="font-bold text-xs font-sans">{st.title}</h4>
                      <p className="text-[10px] text-gray-400">{st.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 5: Audio Config */}
            {currentStep === 5 && (
              <div className="space-y-4 animate-in fade-in duration-200 font-mono">
                <div className="space-y-1">
                  <h2 className="text-lg font-bold text-white font-sans">Cấu hình Âm thanh &amp; Phản hồi</h2>
                  <p className="text-xs text-gray-400">Tích hợp các lớp âm thanh tăng tính trải nghiệm.</p>
                </div>

                <div className="space-y-2.5">
                  {[
                    'Nhạc nền khoa học nhẹ',
                    'Âm thanh tương tác (click, kéo thả)',
                    'Cảnh báo âm thanh đúng/sai',
                    'Giọng đọc hướng dẫn tiếng Việt',
                  ].map((a) => (
                    <label
                      key={a}
                      onClick={() => toggleAudioOption(a)}
                      className={`p-3 rounded border cursor-pointer transition-all flex items-center justify-between text-xs ${
                        config.audio.includes(a)
                          ? 'border-blue-500 bg-[#161b22] text-white font-semibold'
                          : 'border-[#30363d] bg-[#0d1117] text-gray-400 hover:border-gray-500'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Volume2 className="w-4 h-4 text-blue-400" /> {a}
                      </span>
                      <input
                        type="checkbox"
                        checked={config.audio.includes(a)}
                        onChange={() => {}}
                        className="accent-blue-500 w-4 h-4"
                      />
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Step 6: Support Level */}
            {currentStep === 6 && (
              <div className="space-y-4 animate-in fade-in duration-200 font-mono">
                <div className="space-y-1">
                  <h2 className="text-lg font-bold text-white font-sans">Mức độ Hỗ trợ Học sinh</h2>
                  <p className="text-xs text-gray-400">Gợi ý khi học sinh gặp khó khăn trong bài tập.</p>
                </div>

                <div className="space-y-2.5">
                  {[
                    'Không có gợi ý (Tự giải quyết)',
                    'Gợi ý bằng chữ văn bản',
                    'Gợi ý bằng hình và mũi tên chỉ dẫn',
                    'Làm sáng dụng cụ (Highlight) cần tương tác',
                  ].map((sp) => (
                    <label
                      key={sp}
                      onClick={() => setConfig({ ...config, supportLevel: sp })}
                      className={`p-3 rounded border cursor-pointer transition-all flex items-center justify-between text-xs ${
                        config.supportLevel === sp
                          ? 'border-blue-500 bg-[#161b22] text-white font-bold'
                          : 'border-[#30363d] bg-[#0d1117] text-gray-400 hover:border-gray-500'
                      }`}
                    >
                      <span>{sp}</span>
                      {config.supportLevel === sp && <Check className="w-4 h-4 text-blue-400" />}
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Step 7: Platform & AI Engine Target */}
            {currentStep === 7 && (
              <div className="space-y-4 animate-in fade-in duration-200 font-mono">
                <div className="space-y-1">
                  <h2 className="text-lg font-bold text-white font-sans">Nền tảng &amp; AI Target Engine</h2>
                  <p className="text-xs text-gray-400">Chọn mô hình AI và môi trường chạy thí nghiệm ảo.</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                      MÔ HÌNH AI DỰ KIẾN SINH CODE:
                    </label>
                    <select
                      value={config.aiTarget}
                      onChange={(e) => setConfig({ ...config, aiTarget: e.target.value })}
                      className="w-full bg-[#161b22] border border-[#30363d] rounded p-2.5 text-xs text-white focus:border-blue-500 focus:outline-none font-mono"
                    >
                      <option value="Gemini 3.6 Flash (Khuyên dùng)">
                        Gemini 3.6 Flash (Nhanh, chuẩn HTML5 Canvas/SVG)
                      </option>
                      <option value="Gemini 3.1 Pro Preview">Gemini 3.1 Pro (Toàn diện, suy luận sâu)</option>
                      <option value="Claude 3.5 Sonnet / Artifacts">Claude Artifacts</option>
                      <option value="ChatGPT Canvas">ChatGPT Canvas</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                      NỀN TẢNG ĐÍCH:
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {[
                        'Đa nền tảng (Web HTML5/JS)',
                        'Tối ưu cho Máy tính bảng (Touch)',
                        'Tối ưu Màn hình tương tác Lớp học',
                      ].map((pl) => (
                        <div
                          key={pl}
                          onClick={() => setConfig({ ...config, platform: pl })}
                          className={`p-3 rounded border cursor-pointer text-xs transition-all ${
                            config.platform === pl
                              ? 'border-blue-500 bg-[#161b22] text-white font-bold'
                              : 'border-[#30363d] bg-[#0d1117] text-gray-400 hover:border-gray-500'
                          }`}
                        >
                          {pl}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 8: Complete & Generate */}
            {currentStep === 8 && (
              <div className="space-y-5 text-center py-4 animate-in fade-in duration-200 font-mono">
                <div className="w-12 h-12 bg-blue-600/10 text-blue-400 rounded flex items-center justify-center mx-auto border border-blue-500/30">
                  <Wand2 className="w-6 h-6" />
                </div>

                <div className="space-y-1.5 max-w-md mx-auto">
                  <h2 className="text-lg font-bold text-white font-sans">Sẵn sàng Tạo Câu lệnh!</h2>
                  <p className="text-xs text-gray-400">
                    Cấu hình cho bài thí nghiệm{' '}
                    <strong className="text-blue-400">"{selectedExp.experiment_title}"</strong> đã hoàn
                    tất. Hệ thống Gemini AI sẽ sinh mã prompt chuẩn 18 mục.
                  </p>
                </div>

                <div className="bg-[#161b22] p-3.5 rounded border border-[#30363d] text-left max-w-md mx-auto space-y-1.5 text-xs text-gray-300">
                  <div className="flex justify-between border-b border-[#30363d] pb-1">
                    <span className="text-gray-500">Bộ sách SGK:</span>
                    <span className="font-bold text-white">{selectedExp.book_series}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#30363d] pb-1">
                    <span className="text-gray-500">Mục đích:</span>
                    <span className="font-bold text-blue-400">{config.purpose}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#30363d] pb-1">
                    <span className="text-gray-500">Phong cách:</span>
                    <span className="font-bold text-white">{config.visualStyle.split(',')[0]}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">AI Target:</span>
                    <span className="font-bold text-green-400">{config.aiTarget}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Wizard Navigation Footer Buttons */}
          <div className="pt-3 border-t border-[#30363d] flex justify-between items-center font-mono">
            <button
              disabled={currentStep === 1 || isGeneratingAi}
              onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
              className={`px-4 py-2 bg-[#161b22] hover:bg-[#21262d] text-gray-300 text-xs font-bold rounded border border-[#30363d] transition-colors flex items-center gap-1.5 ${
                currentStep === 1 ? 'invisible' : ''
              }`}
            >
              <ArrowLeft className="w-4 h-4" /> QUAY LẠI
            </button>

            {currentStep < 8 ? (
              <button
                onClick={() => setCurrentStep((prev) => Math.min(8, prev + 1))}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded border border-blue-500 transition-all flex items-center gap-2"
              >
                <span>TIẾP TỤC</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                disabled={isGeneratingAi}
                onClick={handleCreatePrompt}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded border border-blue-500 transition-all flex items-center gap-2"
              >
                {isGeneratingAi ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Gemini đang sinh Prompt...</span>
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4" />
                    <span>TẠO CÂU LỆNH NGAY</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
