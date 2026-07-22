import React, { useState } from 'react';
import { ScreenType, Experiment } from '../types';
import {
  FileText,
  Upload,
  CheckCircle2,
  Trash2,
  ShieldCheck,
  BookOpen,
  ArrowRight,
  Info,
  Layers
} from 'lucide-react';

interface LibraryViewProps {
  onNavigate: (screen: ScreenType) => void;
  isBookUploaded: boolean;
  bookSeries: string;
  onUploadBook: (series: string) => void;
  onResetBook: () => void;
  experiments: Experiment[];
}

const BOOK_SERIES_OPTIONS = [
  {
    id: 'Kết nối tri thức với cuộc sống',
    title: 'Khoa học tự nhiên 8 - Kết nối tri thức',
    publisher: 'NXB Giáo dục Việt Nam',
    experimentsCount: 6,
    color: 'from-amber-500 to-orange-600',
  },
  {
    id: 'Cánh diều',
    title: 'Khoa học tự nhiên 8 - Cánh diều',
    publisher: 'NXB Đại học Sư phạm',
    experimentsCount: 5,
    color: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'Chân trời sáng tạo',
    title: 'Khoa học tự nhiên 8 - Chân trời sáng tạo',
    publisher: 'NXB Giáo dục Việt Nam',
    experimentsCount: 5,
    color: 'from-emerald-500 to-teal-600',
  },
];

export const LibraryView: React.FC<LibraryViewProps> = ({
  onNavigate,
  isBookUploaded,
  bookSeries,
  onUploadBook,
  onResetBook,
  experiments,
}) => {
  const [selectedSeries, setSelectedSeries] = useState<string>('Kết nối tri thức với cuộc sống');
  const [isParsing, setIsParsing] = useState<boolean>(false);
  const [parsingProgress, setParsingProgress] = useState<number>(0);
  const [parsingStatus, setParsingStatus] = useState<string>('');

  const handleSimulateUpload = (seriesId: string) => {
    setIsParsing(true);
    setParsingProgress(10);
    setParsingStatus('Đang đọc cấu trúc file PDF SGK...');

    setTimeout(() => {
      setParsingProgress(40);
      setParsingStatus('Đang nhận diện Chương & Mục lục bài học...');
    }, 800);

    setTimeout(() => {
      setParsingProgress(75);
      setParsingStatus('Đang trích xuất danh mục Thí nghiệm Vật lý Lớp 8...');
    }, 1800);

    setTimeout(() => {
      setParsingProgress(100);
      setParsingStatus('Hoàn tất! Đã khóa nguồn dữ liệu chuẩn.');
      setTimeout(() => {
        setIsParsing(false);
        onUploadBook(seriesId);
      }, 600);
    }, 2800);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-2 text-[#c9d1d9]">
      {/* Container */}
      <div className="bg-[#0d1117] border border-[#30363d] rounded-lg overflow-hidden">
        {/* Header bar */}
        <div className="p-4 bg-[#161b22] border-b border-[#30363d] flex justify-between items-center">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              QUẢN LÝ NGUỒN TRI THỨC SGK KHTN 8
            </h3>
            <p className="text-xs text-gray-400 font-mono">
              Chọn bộ sách giáo khoa chuẩn để trích xuất dữ liệu thí nghiệm
            </p>
          </div>
          <span className="text-[11px] font-mono font-bold text-green-400 bg-green-500/10 border border-green-500/30 px-2.5 py-1 rounded flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" /> LOCK-SOURCE MODE ACTIVE
          </span>
        </div>

        <div className="p-6 space-y-6">
          {!isBookUploaded ? (
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">
                  1. CHỌN BỘ SÁCH GIÁO KHOA
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {BOOK_SERIES_OPTIONS.map((series) => (
                    <div
                      key={series.id}
                      onClick={() => setSelectedSeries(series.id)}
                      className={`p-3.5 rounded border cursor-pointer transition-all flex flex-col justify-between ${
                        selectedSeries === series.id
                          ? 'border-blue-500 bg-[#161b22] text-white shadow-sm'
                          : 'border-[#30363d] bg-[#0d1117] hover:border-gray-500 text-gray-300'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="w-7 h-7 rounded bg-[#21262d] border border-[#30363d] flex items-center justify-center text-blue-400">
                          <BookOpen className="w-3.5 h-3.5" />
                        </div>
                        <h4 className="font-bold text-xs text-white leading-tight font-sans">{series.title}</h4>
                        <p className="text-[10px] text-gray-400 font-mono">{series.publisher}</p>
                      </div>

                      <div className="pt-2 border-t border-[#30363d] mt-3 flex justify-between items-center text-[10px] font-mono text-gray-400">
                        <span>{series.experimentsCount} Thí nghiệm</span>
                        {selectedSeries === series.id && (
                          <span className="text-blue-400 font-bold">ĐÃ CHỌN</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upload Zone */}
              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">
                  2. TẢI LÊN TỆP PDF SGK HOẶC SỬ DỤNG NGUỒN CHUẨN TRÍCH XUẤT
                </label>

                <div className="relative border border-dashed border-[#30363d] rounded-lg bg-[#161b22] p-8 flex flex-col items-center justify-center text-center space-y-4 hover:border-blue-500/50 transition-colors">
                  <div className="w-12 h-12 rounded bg-[#21262d] border border-[#30363d] text-blue-400 flex items-center justify-center text-xl">
                    <FileText className="w-6 h-6" />
                  </div>

                  <div className="space-y-1 max-w-md">
                    <h4 className="text-sm font-bold text-white font-mono">
                      XÁC NHẬN NGUỒN TRI THỨC: {selectedSeries}
                    </h4>
                    <p className="text-xs text-gray-400 font-mono">
                      Hệ thống sẽ quét cấu trúc tài liệu PDF SGK KHTN 8, phân tích các bài thí nghiệm Vật lý
                      và khóa dữ liệu cho AI Prompt Generator.
                    </p>
                  </div>

                  <button
                    onClick={() => handleSimulateUpload(selectedSeries)}
                    disabled={isParsing}
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs font-bold rounded border border-blue-500 transition-colors flex items-center gap-2"
                  >
                    <Upload className="w-4 h-4" />
                    <span>TẢI LÊN &amp; KHÓA NGUỒN SGK NGAY</span>
                  </button>

                  {/* Parsing overlay */}
                  {isParsing && (
                    <div className="absolute inset-0 bg-[#0d1117]/95 rounded-lg flex flex-col items-center justify-center p-6 space-y-3 z-20 font-mono">
                      <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                      <div className="text-center space-y-1">
                        <h4 className="text-xs font-bold text-white">{parsingStatus}</h4>
                        <div className="w-64 h-1.5 bg-[#21262d] rounded overflow-hidden border border-[#30363d]">
                          <div
                            className="h-full bg-blue-500 transition-all duration-300"
                            style={{ width: `${parsingProgress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Uploaded State Card */
            <div className="space-y-5">
              <div className="bg-[#161b22] border border-green-500/30 p-5 rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-14 bg-[#0d1117] border border-[#30363d] rounded flex flex-col items-center justify-center text-green-400 shrink-0 font-mono">
                    <FileText className="w-6 h-6 text-green-400" />
                    <span className="text-[8px] font-bold text-gray-400 mt-0.5">KHTN 8</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-white font-mono">{bookSeries}</h4>
                      <span className="text-[10px] bg-green-500/10 text-green-400 font-mono font-bold px-2 py-0.5 rounded border border-green-500/30">
                        LOCKED SOURCE
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 font-mono">
                      Toàn bộ {experiments.length} thí nghiệm Vật lý đã được xác minh thành công theo chương
                      trình GDPT 2018.
                    </p>
                  </div>
                </div>

                <button
                  onClick={onResetBook}
                  className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-mono font-bold rounded transition-colors flex items-center gap-1.5 shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" /> GỠ BỎ NGUỒN
                </button>
              </div>

              {/* Summary Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 font-mono">
                <div className="bg-[#161b22] p-3 rounded border border-[#30363d]">
                  <span className="text-[10px] font-bold text-gray-500 uppercase">CHƯƠNG VẬT LÝ</span>
                  <div className="text-base font-bold text-white mt-0.5">03 Chương</div>
                </div>
                <div className="bg-[#161b22] p-3 rounded border border-[#30363d]">
                  <span className="text-[10px] font-bold text-gray-500 uppercase">HỒ SƠ THÍ NGHIỆM</span>
                  <div className="text-base font-bold text-blue-400 mt-0.5">
                    {experiments.length} Hồ sơ
                  </div>
                </div>
                <div className="bg-[#161b22] p-3 rounded border border-[#30363d] col-span-2 md:col-span-1">
                  <span className="text-[10px] font-bold text-gray-500 uppercase">
                    BẢO MẬT AI
                  </span>
                  <div className="text-xs font-semibold text-green-400 mt-1">
                    ✓ LOCK-SOURCE MODE
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-[#30363d]">
                <button
                  onClick={() => onNavigate('experiments')}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs font-bold rounded border border-blue-500 transition-colors flex items-center gap-2"
                >
                  <span>XEM DANH MỤC THÍ NGHIỆM</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Note info */}
      <div className="bg-[#0d1117] border border-[#30363d] p-3.5 rounded-lg flex gap-3 text-xs text-gray-400 font-mono">
        <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
        <p>
          <strong className="text-gray-200 uppercase">Quy tắc Nguồn duy nhất:</strong> Nút "Tạo câu lệnh" yêu cầu
          xác nhận SGK trước khi hoạt động. Hệ thống từ chối tạo nội dung, dụng cụ hoặc số liệu không thuộc
          SGK.
        </p>
      </div>
    </div>
  );
};
