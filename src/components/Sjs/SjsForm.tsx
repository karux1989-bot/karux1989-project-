import React, { useState, useCallback } from 'react';
import {
  SjsData,
  JobGrade,
  EmploymentType,
  JobStatus,
  JobResponsibility,
  Qualification,
  KPI,
  createEmptySjs,
} from '../../types/sjs';
import './Sjs.css';

/** 고유 ID 생성 유틸 */
const generateId = (): string => Math.random().toString(36).substring(2, 11);

interface SjsFormProps {
  /** 수정 시 기존 데이터 */
  initialData?: SjsData;
  /** 폼 제출 핸들러 */
  onSubmit: (data: Omit<SjsData, 'id' | 'createdAt' | 'updatedAt' | 'version'>) => void;
  /** 취소 핸들러 */
  onCancel?: () => void;
}

const JOB_GRADES: JobGrade[] = ['사원', '주임', '대리', '과장', '차장', '부장', '이사', '상무', '전무', '부사장', '사장'];
const EMPLOYMENT_TYPES: EmploymentType[] = ['정규직', '계약직', '파견직', '인턴', '아르바이트'];
const JOB_STATUSES: JobStatus[] = ['활성', '비활성', '검토중', '폐지'];
const WORK_TYPES = ['사무직', '현장직', '영업직', '연구직', '기술직'] as const;
const TRAVEL_FREQUENCIES = ['없음', '월1회미만', '월1~2회', '월3~4회', '주1회이상'] as const;
const QUALIFICATION_TYPES = ['학력', '경력', '자격증', '기술', '기타'] as const;

const SjsForm: React.FC<SjsFormProps> = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState(() => {
    if (initialData) {
      const { id, createdAt, updatedAt, version, ...rest } = initialData;
      return rest;
    }
    return createEmptySjs();
  });

  const [activeTab, setActiveTab] = useState<'basic' | 'responsibilities' | 'qualifications' | 'kpi' | 'conditions'>('basic');

  /** 기본 필드 변경 핸들러 */
  const handleChange = useCallback((field: string, value: string | number | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  /** 근무조건 필드 변경 핸들러 */
  const handleWorkConditionChange = useCallback((field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      workCondition: { ...prev.workCondition, [field]: value },
    }));
  }, []);

  // === 직무 책임 관련 ===
  const addResponsibility = useCallback(() => {
    const newResp: JobResponsibility = { id: generateId(), area: '', tasks: [''], weight: 0 };
    setFormData(prev => ({
      ...prev,
      responsibilities: [...prev.responsibilities, newResp],
    }));
  }, []);

  const updateResponsibility = useCallback((id: string, field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      responsibilities: prev.responsibilities.map(r =>
        r.id === id ? { ...r, [field]: value } : r
      ),
    }));
  }, []);

  const updateResponsibilityTask = useCallback((respId: string, taskIndex: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      responsibilities: prev.responsibilities.map(r => {
        if (r.id !== respId) return r;
        const tasks = [...r.tasks];
        tasks[taskIndex] = value;
        return { ...r, tasks };
      }),
    }));
  }, []);

  const addTaskToResponsibility = useCallback((respId: string) => {
    setFormData(prev => ({
      ...prev,
      responsibilities: prev.responsibilities.map(r =>
        r.id === respId ? { ...r, tasks: [...r.tasks, ''] } : r
      ),
    }));
  }, []);

  const removeResponsibility = useCallback((id: string) => {
    setFormData(prev => ({
      ...prev,
      responsibilities: prev.responsibilities.filter(r => r.id !== id),
    }));
  }, []);

  // === 자격 요건 관련 ===
  const addQualification = useCallback(() => {
    const newQual: Qualification = { id: generateId(), type: '학력', description: '', isRequired: true };
    setFormData(prev => ({
      ...prev,
      qualifications: [...prev.qualifications, newQual],
    }));
  }, []);

  const updateQualification = useCallback((id: string, field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      qualifications: prev.qualifications.map(q =>
        q.id === id ? { ...q, [field]: value } : q
      ),
    }));
  }, []);

  const removeQualification = useCallback((id: string) => {
    setFormData(prev => ({
      ...prev,
      qualifications: prev.qualifications.filter(q => q.id !== id),
    }));
  }, []);

  // === KPI 관련 ===
  const addKpi = useCallback(() => {
    const newKpi: KPI = { id: generateId(), name: '', description: '', unit: '', target: '', weight: 0 };
    setFormData(prev => ({
      ...prev,
      kpis: [...prev.kpis, newKpi],
    }));
  }, []);

  const updateKpi = useCallback((id: string, field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      kpis: prev.kpis.map(k =>
        k.id === id ? { ...k, [field]: value } : k
      ),
    }));
  }, []);

  const removeKpi = useCallback((id: string) => {
    setFormData(prev => ({
      ...prev,
      kpis: prev.kpis.filter(k => k.id !== id),
    }));
  }, []);

  /** 폼 제출 */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className="sjs-form" onSubmit={handleSubmit}>
      <div className="sjs-form-header">
        <h2>{initialData ? '사전직무설명서 수정' : '사전직무설명서 작성'}</h2>
        <p className="sjs-form-subtitle">Standard Job Specification (SJS)</p>
      </div>

      {/* 탭 네비게이션 */}
      <div className="sjs-tabs">
        <button type="button" className={`sjs-tab ${activeTab === 'basic' ? 'active' : ''}`} onClick={() => setActiveTab('basic')}>
          기본 정보
        </button>
        <button type="button" className={`sjs-tab ${activeTab === 'responsibilities' ? 'active' : ''}`} onClick={() => setActiveTab('responsibilities')}>
          직무 책임
        </button>
        <button type="button" className={`sjs-tab ${activeTab === 'qualifications' ? 'active' : ''}`} onClick={() => setActiveTab('qualifications')}>
          자격 요건
        </button>
        <button type="button" className={`sjs-tab ${activeTab === 'kpi' ? 'active' : ''}`} onClick={() => setActiveTab('kpi')}>
          핵심 성과 지표
        </button>
        <button type="button" className={`sjs-tab ${activeTab === 'conditions' ? 'active' : ''}`} onClick={() => setActiveTab('conditions')}>
          근무 조건
        </button>
      </div>

      <div className="sjs-form-content">
        {/* ===== 기본 정보 탭 ===== */}
        {activeTab === 'basic' && (
          <div className="sjs-section">
            <div className="sjs-grid">
              <div className="sjs-field">
                <label>직무명 <span className="required">*</span></label>
                <input type="text" value={formData.jobTitle} onChange={e => handleChange('jobTitle', e.target.value)} placeholder="예: 인사기획 담당자" required />
              </div>
              <div className="sjs-field">
                <label>직무 코드 <span className="required">*</span></label>
                <input type="text" value={formData.jobCode} onChange={e => handleChange('jobCode', e.target.value)} placeholder="예: HR-001" required />
              </div>
              <div className="sjs-field">
                <label>소속 부서 <span className="required">*</span></label>
                <input type="text" value={formData.department} onChange={e => handleChange('department', e.target.value)} placeholder="예: 인사팀" required />
              </div>
              <div className="sjs-field">
                <label>상위 부서</label>
                <input type="text" value={formData.parentDepartment} onChange={e => handleChange('parentDepartment', e.target.value)} placeholder="예: 경영지원본부" />
              </div>
              <div className="sjs-field">
                <label>직무 등급</label>
                <select value={formData.jobGrade} onChange={e => handleChange('jobGrade', e.target.value)}>
                  {JOB_GRADES.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div className="sjs-field">
                <label>고용 형태</label>
                <select value={formData.employmentType} onChange={e => handleChange('employmentType', e.target.value)}>
                  {EMPLOYMENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="sjs-field">
                <label>직무 상태</label>
                <select value={formData.status} onChange={e => handleChange('status', e.target.value)}>
                  {JOB_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="sjs-field">
                <label>직속 상급자</label>
                <input type="text" value={formData.reportsTo} onChange={e => handleChange('reportsTo', e.target.value)} placeholder="예: 인사팀장" />
              </div>
              <div className="sjs-field">
                <label>관리 하위 직원 수</label>
                <input type="number" min={0} value={formData.directReports} onChange={e => handleChange('directReports', parseInt(e.target.value) || 0)} />
              </div>
              <div className="sjs-field">
                <label>작성자</label>
                <input type="text" value={formData.createdBy} onChange={e => handleChange('createdBy', e.target.value)} placeholder="작성자명" />
              </div>
              <div className="sjs-field">
                <label>승인자</label>
                <input type="text" value={formData.approvedBy} onChange={e => handleChange('approvedBy', e.target.value)} placeholder="승인자명" />
              </div>
              <div className="sjs-field">
                <label>승인일</label>
                <input type="date" value={formData.approvedAt} onChange={e => handleChange('approvedAt', e.target.value)} />
              </div>
            </div>

            <div className="sjs-field full-width">
              <label>직무 개요 <span className="required">*</span></label>
              <textarea value={formData.summary} onChange={e => handleChange('summary', e.target.value)} placeholder="해당 직무의 전반적인 개요를 작성하세요." rows={3} required />
            </div>
            <div className="sjs-field full-width">
              <label>직무 목적</label>
              <textarea value={formData.purpose} onChange={e => handleChange('purpose', e.target.value)} placeholder="해당 직무가 조직 내에서 수행하는 목적을 기술하세요." rows={3} />
            </div>
          </div>
        )}

        {/* ===== 직무 책임 탭 ===== */}
        {activeTab === 'responsibilities' && (
          <div className="sjs-section">
            <div className="sjs-section-header">
              <h3>직무 책임 및 업무 내용</h3>
              <button type="button" className="sjs-btn-add" onClick={addResponsibility}>+ 책임 영역 추가</button>
            </div>
            {formData.responsibilities.length === 0 && (
              <div className="sjs-empty">등록된 직무 책임이 없습니다. 위 버튼을 클릭하여 추가하세요.</div>
            )}
            {formData.responsibilities.map((resp, idx) => (
              <div key={resp.id} className="sjs-card">
                <div className="sjs-card-header">
                  <span className="sjs-card-number">{idx + 1}</span>
                  <button type="button" className="sjs-btn-remove" onClick={() => removeResponsibility(resp.id)}>삭제</button>
                </div>
                <div className="sjs-grid">
                  <div className="sjs-field">
                    <label>책임 영역</label>
                    <input type="text" value={resp.area} onChange={e => updateResponsibility(resp.id, 'area', e.target.value)} placeholder="예: 채용 관리" />
                  </div>
                  <div className="sjs-field">
                    <label>업무 비중 (%)</label>
                    <input type="number" min={0} max={100} value={resp.weight} onChange={e => updateResponsibility(resp.id, 'weight', parseInt(e.target.value) || 0)} />
                  </div>
                </div>
                <div className="sjs-field full-width">
                  <label>세부 업무</label>
                  {resp.tasks.map((task, taskIdx) => (
                    <div key={taskIdx} className="sjs-task-row">
                      <span className="sjs-task-bullet">{taskIdx + 1}.</span>
                      <input type="text" value={task} onChange={e => updateResponsibilityTask(resp.id, taskIdx, e.target.value)} placeholder="세부 업무 내용을 입력하세요" />
                    </div>
                  ))}
                  <button type="button" className="sjs-btn-add-small" onClick={() => addTaskToResponsibility(resp.id)}>+ 세부 업무 추가</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ===== 자격 요건 탭 ===== */}
        {activeTab === 'qualifications' && (
          <div className="sjs-section">
            <div className="sjs-section-header">
              <h3>자격 요건</h3>
              <button type="button" className="sjs-btn-add" onClick={addQualification}>+ 자격 요건 추가</button>
            </div>
            {formData.qualifications.length === 0 && (
              <div className="sjs-empty">등록된 자격 요건이 없습니다. 위 버튼을 클릭하여 추가하세요.</div>
            )}
            {formData.qualifications.map((qual, idx) => (
              <div key={qual.id} className="sjs-card">
                <div className="sjs-card-header">
                  <span className="sjs-card-number">{idx + 1}</span>
                  <button type="button" className="sjs-btn-remove" onClick={() => removeQualification(qual.id)}>삭제</button>
                </div>
                <div className="sjs-grid">
                  <div className="sjs-field">
                    <label>자격 유형</label>
                    <select value={qual.type} onChange={e => updateQualification(qual.id, 'type', e.target.value)}>
                      {QUALIFICATION_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="sjs-field">
                    <label>필수 여부</label>
                    <label className="sjs-checkbox">
                      <input type="checkbox" checked={qual.isRequired} onChange={e => updateQualification(qual.id, 'isRequired', e.target.checked)} />
                      <span>필수 자격</span>
                    </label>
                  </div>
                </div>
                <div className="sjs-field full-width">
                  <label>자격 내용</label>
                  <input type="text" value={qual.description} onChange={e => updateQualification(qual.id, 'description', e.target.value)} placeholder="예: 경영학 또는 관련 학과 학사 이상" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ===== KPI 탭 ===== */}
        {activeTab === 'kpi' && (
          <div className="sjs-section">
            <div className="sjs-section-header">
              <h3>핵심 성과 지표 (KPI)</h3>
              <button type="button" className="sjs-btn-add" onClick={addKpi}>+ KPI 추가</button>
            </div>
            {formData.kpis.length === 0 && (
              <div className="sjs-empty">등록된 KPI가 없습니다. 위 버튼을 클릭하여 추가하세요.</div>
            )}
            {formData.kpis.map((kpi, idx) => (
              <div key={kpi.id} className="sjs-card">
                <div className="sjs-card-header">
                  <span className="sjs-card-number">{idx + 1}</span>
                  <button type="button" className="sjs-btn-remove" onClick={() => removeKpi(kpi.id)}>삭제</button>
                </div>
                <div className="sjs-grid">
                  <div className="sjs-field">
                    <label>지표명</label>
                    <input type="text" value={kpi.name} onChange={e => updateKpi(kpi.id, 'name', e.target.value)} placeholder="예: 채용 목표 달성률" />
                  </div>
                  <div className="sjs-field">
                    <label>측정 단위</label>
                    <input type="text" value={kpi.unit} onChange={e => updateKpi(kpi.id, 'unit', e.target.value)} placeholder="예: %" />
                  </div>
                  <div className="sjs-field">
                    <label>목표값</label>
                    <input type="text" value={kpi.target} onChange={e => updateKpi(kpi.id, 'target', e.target.value)} placeholder="예: 95% 이상" />
                  </div>
                  <div className="sjs-field">
                    <label>가중치 (%)</label>
                    <input type="number" min={0} max={100} value={kpi.weight} onChange={e => updateKpi(kpi.id, 'weight', parseInt(e.target.value) || 0)} />
                  </div>
                </div>
                <div className="sjs-field full-width">
                  <label>지표 설명</label>
                  <textarea value={kpi.description} onChange={e => updateKpi(kpi.id, 'description', e.target.value)} placeholder="해당 KPI에 대한 상세 설명을 입력하세요." rows={2} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ===== 근무 조건 탭 ===== */}
        {activeTab === 'conditions' && (
          <div className="sjs-section">
            <h3>근무 조건</h3>
            <div className="sjs-grid">
              <div className="sjs-field">
                <label>근무 형태</label>
                <select value={formData.workCondition.workType} onChange={e => handleWorkConditionChange('workType', e.target.value)}>
                  {WORK_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="sjs-field">
                <label>근무 시간</label>
                <input type="text" value={formData.workCondition.workHours} onChange={e => handleWorkConditionChange('workHours', e.target.value)} placeholder="예: 09:00 ~ 18:00" />
              </div>
              <div className="sjs-field">
                <label>근무 장소</label>
                <input type="text" value={formData.workCondition.workLocation} onChange={e => handleWorkConditionChange('workLocation', e.target.value)} placeholder="예: 서울시 강남구 본사" />
              </div>
              <div className="sjs-field">
                <label>출장 빈도</label>
                <select value={formData.workCondition.travelFrequency} onChange={e => handleWorkConditionChange('travelFrequency', e.target.value)}>
                  {TRAVEL_FREQUENCIES.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
              <div className="sjs-field">
                <label>재택근무 가능 여부</label>
                <label className="sjs-checkbox">
                  <input type="checkbox" checked={formData.workCondition.remoteWorkAvailable} onChange={e => handleWorkConditionChange('remoteWorkAvailable', e.target.checked)} />
                  <span>재택근무 가능</span>
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 하단 버튼 */}
      <div className="sjs-form-actions">
        {onCancel && (
          <button type="button" className="sjs-btn-cancel" onClick={onCancel}>취소</button>
        )}
        <button type="submit" className="sjs-btn-submit">
          {initialData ? '수정 완료' : '작성 완료'}
        </button>
      </div>
    </form>
  );
};

export default SjsForm;
