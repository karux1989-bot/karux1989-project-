import React from 'react';
import { SjsData } from '../../types/sjs';
import './Sjs.css';

interface SjsViewProps {
  data: SjsData;
  onEdit?: () => void;
  onBack?: () => void;
}

/** 상태 뱃지 색상 매핑 */
const getStatusClass = (status: string): string => {
  switch (status) {
    case '활성': return 'status-active';
    case '비활성': return 'status-inactive';
    case '검토중': return 'status-review';
    case '폐지': return 'status-deprecated';
    default: return '';
  }
};

const SjsView: React.FC<SjsViewProps> = ({ data, onEdit, onBack }) => {
  return (
    <div className="sjs-view">
      <div className="sjs-view-header">
        <div className="sjs-view-title-group">
          {onBack && (
            <button className="sjs-btn-back" onClick={onBack}>← 목록</button>
          )}
          <div>
            <h2>{data.jobTitle}</h2>
            <p className="sjs-view-subtitle">
              {data.jobCode} | {data.department} | v{data.version}
            </p>
          </div>
        </div>
        <div className="sjs-view-actions">
          <span className={`sjs-status-badge ${getStatusClass(data.status)}`}>{data.status}</span>
          {onEdit && (
            <button className="sjs-btn-edit" onClick={onEdit}>수정</button>
          )}
        </div>
      </div>

      {/* 기본 정보 */}
      <div className="sjs-view-section">
        <h3 className="sjs-view-section-title">기본 정보</h3>
        <div className="sjs-view-grid">
          <div className="sjs-view-item">
            <span className="sjs-view-label">직무명</span>
            <span className="sjs-view-value">{data.jobTitle}</span>
          </div>
          <div className="sjs-view-item">
            <span className="sjs-view-label">직무 코드</span>
            <span className="sjs-view-value">{data.jobCode}</span>
          </div>
          <div className="sjs-view-item">
            <span className="sjs-view-label">소속 부서</span>
            <span className="sjs-view-value">{data.department}</span>
          </div>
          <div className="sjs-view-item">
            <span className="sjs-view-label">상위 부서</span>
            <span className="sjs-view-value">{data.parentDepartment || '-'}</span>
          </div>
          <div className="sjs-view-item">
            <span className="sjs-view-label">직무 등급</span>
            <span className="sjs-view-value">{data.jobGrade}</span>
          </div>
          <div className="sjs-view-item">
            <span className="sjs-view-label">고용 형태</span>
            <span className="sjs-view-value">{data.employmentType}</span>
          </div>
          <div className="sjs-view-item">
            <span className="sjs-view-label">직속 상급자</span>
            <span className="sjs-view-value">{data.reportsTo || '-'}</span>
          </div>
          <div className="sjs-view-item">
            <span className="sjs-view-label">관리 하위 직원</span>
            <span className="sjs-view-value">{data.directReports}명</span>
          </div>
        </div>
      </div>

      {/* 직무 개요 & 목적 */}
      <div className="sjs-view-section">
        <h3 className="sjs-view-section-title">직무 개요</h3>
        <p className="sjs-view-text">{data.summary || '-'}</p>
        {data.purpose && (
          <>
            <h4 className="sjs-view-sub-title">직무 목적</h4>
            <p className="sjs-view-text">{data.purpose}</p>
          </>
        )}
      </div>

      {/* 직무 책임 */}
      {data.responsibilities.length > 0 && (
        <div className="sjs-view-section">
          <h3 className="sjs-view-section-title">직무 책임</h3>
          {data.responsibilities.map((resp, idx) => (
            <div key={resp.id} className="sjs-view-card">
              <div className="sjs-view-card-header">
                <strong>{idx + 1}. {resp.area}</strong>
                <span className="sjs-view-weight">비중 {resp.weight}%</span>
              </div>
              <ul className="sjs-view-tasks">
                {resp.tasks.filter(t => t.trim()).map((task, taskIdx) => (
                  <li key={taskIdx}>{task}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* 자격 요건 */}
      {data.qualifications.length > 0 && (
        <div className="sjs-view-section">
          <h3 className="sjs-view-section-title">자격 요건</h3>
          <div className="sjs-view-table">
            <table>
              <thead>
                <tr>
                  <th>유형</th>
                  <th>내용</th>
                  <th>필수 여부</th>
                </tr>
              </thead>
              <tbody>
                {data.qualifications.map(qual => (
                  <tr key={qual.id}>
                    <td><span className="sjs-view-tag">{qual.type}</span></td>
                    <td>{qual.description}</td>
                    <td>{qual.isRequired ? <span className="sjs-required-badge">필수</span> : <span className="sjs-optional-badge">우대</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* KPI */}
      {data.kpis.length > 0 && (
        <div className="sjs-view-section">
          <h3 className="sjs-view-section-title">핵심 성과 지표 (KPI)</h3>
          <div className="sjs-view-table">
            <table>
              <thead>
                <tr>
                  <th>지표명</th>
                  <th>설명</th>
                  <th>측정 단위</th>
                  <th>목표값</th>
                  <th>가중치</th>
                </tr>
              </thead>
              <tbody>
                {data.kpis.map(kpi => (
                  <tr key={kpi.id}>
                    <td><strong>{kpi.name}</strong></td>
                    <td>{kpi.description}</td>
                    <td>{kpi.unit}</td>
                    <td>{kpi.target}</td>
                    <td>{kpi.weight}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 근무 조건 */}
      <div className="sjs-view-section">
        <h3 className="sjs-view-section-title">근무 조건</h3>
        <div className="sjs-view-grid">
          <div className="sjs-view-item">
            <span className="sjs-view-label">근무 형태</span>
            <span className="sjs-view-value">{data.workCondition.workType}</span>
          </div>
          <div className="sjs-view-item">
            <span className="sjs-view-label">근무 시간</span>
            <span className="sjs-view-value">{data.workCondition.workHours}</span>
          </div>
          <div className="sjs-view-item">
            <span className="sjs-view-label">근무 장소</span>
            <span className="sjs-view-value">{data.workCondition.workLocation || '-'}</span>
          </div>
          <div className="sjs-view-item">
            <span className="sjs-view-label">출장 빈도</span>
            <span className="sjs-view-value">{data.workCondition.travelFrequency}</span>
          </div>
          <div className="sjs-view-item">
            <span className="sjs-view-label">재택근무</span>
            <span className="sjs-view-value">{data.workCondition.remoteWorkAvailable ? '가능' : '불가'}</span>
          </div>
        </div>
      </div>

      {/* 문서 정보 */}
      <div className="sjs-view-section sjs-view-meta">
        <h3 className="sjs-view-section-title">문서 정보</h3>
        <div className="sjs-view-grid">
          <div className="sjs-view-item">
            <span className="sjs-view-label">작성자</span>
            <span className="sjs-view-value">{data.createdBy || '-'}</span>
          </div>
          <div className="sjs-view-item">
            <span className="sjs-view-label">작성일</span>
            <span className="sjs-view-value">{data.createdAt || '-'}</span>
          </div>
          <div className="sjs-view-item">
            <span className="sjs-view-label">최종 수정일</span>
            <span className="sjs-view-value">{data.updatedAt || '-'}</span>
          </div>
          <div className="sjs-view-item">
            <span className="sjs-view-label">승인자</span>
            <span className="sjs-view-value">{data.approvedBy || '-'}</span>
          </div>
          <div className="sjs-view-item">
            <span className="sjs-view-label">승인일</span>
            <span className="sjs-view-value">{data.approvedAt || '-'}</span>
          </div>
          <div className="sjs-view-item">
            <span className="sjs-view-label">버전</span>
            <span className="sjs-view-value">v{data.version}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SjsView;
