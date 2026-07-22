import React, { useState } from 'react';
import { ScreenType, Experiment, SavedPrompt, ToastMessage } from './types';
import { mockExperiments } from './data/mockExperiments';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ToastContainer } from './components/Toast';

import { HomeView } from './components/HomeView';
import { LibraryView } from './components/LibraryView';
import { ExperimentsView } from './components/ExperimentsView';
import { GeneratorView } from './components/GeneratorView';
import { ResultView } from './components/ResultView';
import { ValidationView } from './components/ValidationView';
import { SavedView } from './components/SavedView';
import { SimulatorSandbox } from './components/Simulators/SimulatorSandbox';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('home');
  const [isBookUploaded, setIsBookUploaded] = useState<boolean>(true); // Pre-loaded textbook for instant UX
  const [bookSeries, setBookSeries] = useState<string>('Kết nối tri thức với cuộc sống');
  const [experiments, setExperiments] = useState<Experiment[]>(mockExperiments);
  const [selectedExpId, setSelectedExpId] = useState<string>('exp_01');
  const [savedPrompts, setSavedPrompts] = useState<SavedPrompt[]>([]);
  const [currentPrompt, setCurrentPrompt] = useState<SavedPrompt | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Toast Helpers
  const addToast = (message: string, type: 'info' | 'success' | 'warning' | 'danger' = 'info') => {
    const newToast: ToastMessage = {
      id: 'toast_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      message,
      type,
    };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
    }, 4000);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Handlers for Textbook Upload
  const handleUploadBook = (seriesName: string) => {
    setIsBookUploaded(true);
    setBookSeries(seriesName);
    addToast(`Đã tải & khóa thành công nguồn SGK: ${seriesName}`, 'success');
  };

  const handleResetBook = () => {
    setIsBookUploaded(false);
    addToast('Đã gỡ bỏ tài liệu nguồn SGK.', 'info');
  };

  // Handlers for Saved Prompts
  const handleGenerateComplete = (promptData: SavedPrompt) => {
    setCurrentPrompt(promptData);
    setSavedPrompts((prev) => [promptData, ...prev.filter((p) => p.id !== promptData.id)]);
    addToast('Đã tạo thành công câu lệnh chuẩn 15 mục!', 'success');
  };

  const handleDeletePrompt = (id: string) => {
    setSavedPrompts((prev) => prev.filter((p) => p.id !== id));
    if (currentPrompt && currentPrompt.id === id) {
      setCurrentPrompt(null);
    }
    addToast('Đã xóa câu lệnh khỏi thư viện.', 'info');
  };

  const selectedExp = experiments.find((e) => e.experiment_id === selectedExpId) || experiments[0];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0a0c10] font-sans text-[#c9d1d9] antialiased selection:bg-blue-600 selection:text-white">
      {/* Sidebar Navigation */}
      <Sidebar
        currentScreen={currentScreen}
        onNavigate={setCurrentScreen}
        isBookUploaded={isBookUploaded}
      />

      {/* Main Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden bg-[#0a0c10] relative">
        <Header
          currentScreen={currentScreen}
          isBookUploaded={isBookUploaded}
          bookSeries={bookSeries}
        />

        {/* Content Container */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-[#0a0c10]">
          {currentScreen === 'home' && (
            <HomeView
              onNavigate={setCurrentScreen}
              isBookUploaded={isBookUploaded}
              bookSeries={bookSeries}
              experiments={experiments}
              savedPrompts={savedPrompts}
            />
          )}

          {currentScreen === 'library' && (
            <LibraryView
              onNavigate={setCurrentScreen}
              isBookUploaded={isBookUploaded}
              bookSeries={bookSeries}
              onUploadBook={handleUploadBook}
              onResetBook={handleResetBook}
              experiments={experiments}
            />
          )}

          {currentScreen === 'experiments' && (
            <ExperimentsView
              onNavigate={setCurrentScreen}
              isBookUploaded={isBookUploaded}
              experiments={experiments}
              onSelectExperiment={setSelectedExpId}
            />
          )}

          {currentScreen === 'generator' && (
            <GeneratorView
              onNavigate={setCurrentScreen}
              selectedExp={selectedExp}
              onGenerateComplete={handleGenerateComplete}
            />
          )}

          {currentScreen === 'result' && (
            <ResultView
              onNavigate={setCurrentScreen}
              promptData={currentPrompt}
              onShowToast={addToast}
            />
          )}

          {currentScreen === 'validation' && (
            <ValidationView
              onNavigate={setCurrentScreen}
              promptData={currentPrompt}
              onShowToast={addToast}
            />
          )}

          {currentScreen === 'saved' && (
            <SavedView
              onNavigate={setCurrentScreen}
              savedPrompts={savedPrompts}
              onSelectPrompt={setCurrentPrompt}
              onDeletePrompt={handleDeletePrompt}
              onShowToast={addToast}
            />
          )}

          {currentScreen === 'simulator' && <SimulatorSandbox />}
        </main>
      </div>

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />
    </div>
  );
}
