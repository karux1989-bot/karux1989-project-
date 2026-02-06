import React, { useState, useCallback } from 'react';
import { SjsForm, SjsView, SjsList } from './components/Sjs';
import { SjsData } from './types/sjs';
import { sampleSjsData } from './data/sampleSjs';
import './App.css';

type AppView = 'list' | 'view' | 'create' | 'edit';

function App() {
  const [currentView, setCurrentView] = useState<AppView>('list');
  const [sjsList, setSjsList] = useState<SjsData[]>(sampleSjsData);
  const [selectedSjs, setSelectedSjs] = useState<SjsData | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  /** 토스트 알림 표시 */
  const showToast = useCallback((message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  }, []);

  /** 목록에서 항목 선택 */
  const handleSelect = useCallback((item: SjsData) => {
    setSelectedSjs(item);
    setCurrentView('view');
  }, []);

  /** 새로 작성 */
  const handleCreate = useCallback(() => {
    setSelectedSjs(null);
    setCurrentView('create');
  }, []);

  /** 수정 모드 */
  const handleEdit = useCallback(() => {
    setCurrentView('edit');
  }, []);

  /** 목록으로 돌아가기 */
  const handleBack = useCallback(() => {
    setSelectedSjs(null);
    setCurrentView('list');
  }, []);

  /** 폼 제출 (신규 / 수정) */
  const handleSubmit = useCallback((data: Omit<SjsData, 'id' | 'createdAt' | 'updatedAt' | 'version'>) => {
    const now = new Date().toISOString().split('T')[0];

    if (currentView === 'edit' && selectedSjs) {
      // 수정
      const updated: SjsData = {
        ...selectedSjs,
        ...data,
        updatedAt: now,
        version: selectedSjs.version + 1,
      };
      setSjsList(prev => prev.map(item => item.id === selectedSjs.id ? updated : item));
      setSelectedSjs(updated);
      setCurrentView('view');
      showToast('직무설명서가 수정되었습니다.');
    } else {
      // 신규 생성
      const newSjs: SjsData = {
        ...data,
        id: `sjs-${Date.now()}`,
        createdAt: now,
        updatedAt: now,
        version: 1,
      } as SjsData;
      setSjsList(prev => [newSjs, ...prev]);
      setSelectedSjs(newSjs);
      setCurrentView('view');
      showToast('새 직무설명서가 생성되었습니다.');
    }
  }, [currentView, selectedSjs, showToast]);

  return (
    <div className="sjs-app">
      <header className="sjs-app-header">
        <h1 onClick={handleBack} style={{ cursor: 'pointer' }}>인사 노무 자동화 시스템</h1>
        <p>사전직무설명서 (SJS) 관리</p>
      </header>

      <main className="sjs-app-content">
        {currentView === 'list' && (
          <SjsList
            items={sjsList}
            onSelect={handleSelect}
            onCreate={handleCreate}
          />
        )}

        {currentView === 'view' && selectedSjs && (
          <SjsView
            data={selectedSjs}
            onEdit={handleEdit}
            onBack={handleBack}
          />
        )}

        {currentView === 'create' && (
          <SjsForm
            onSubmit={handleSubmit}
            onCancel={handleBack}
          />
        )}

        {currentView === 'edit' && selectedSjs && (
          <SjsForm
            initialData={selectedSjs}
            onSubmit={handleSubmit}
            onCancel={() => setCurrentView('view')}
          />
        )}
      </main>

      {toast && <div className="sjs-toast">{toast}</div>}
    </div>
  );
}

export default App;
