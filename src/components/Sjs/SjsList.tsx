import React, { useState } from 'react';
import { SjsData } from '../../types/sjs';
import './Sjs.css';

interface SjsListProps {
  items: SjsData[];
  onSelect: (item: SjsData) => void;
  onCreate: () => void;
}

const SjsList: React.FC<SjsListProps> = ({ items, onSelect, onCreate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('전체');
  const [filterDepartment, setFilterDepartment] = useState<string>('전체');

  /** 고유 부서 목록 추출 */
  const departments = ['전체', ...Array.from(new Set(items.map(i => i.department).filter(Boolean)))];

  /** 필터링된 목록 */
  const filteredItems = items.filter(item => {
    const matchSearch = searchTerm === '' ||
      item.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.jobCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = filterStatus === '전체' || item.status === filterStatus;
    const matchDept = filterDepartment === '전체' || item.department === filterDepartment;
    return matchSearch && matchStatus && matchDept;
  });

  /** 상태 뱃지 클래스 */
  const getStatusClass = (status: string): string => {
    switch (status) {
      case '활성': return 'status-active';
      case '비활성': return 'status-inactive';
      case '검토중': return 'status-review';
      case '폐지': return 'status-deprecated';
      default: return '';
    }
  };

  return (
    <div className="sjs-list">
      <div className="sjs-list-header">
        <div>
          <h2>사전직무설명서 (SJS) 목록</h2>
          <p className="sjs-list-count">총 {filteredItems.length}건</p>
        </div>
        <button className="sjs-btn-create" onClick={onCreate}>+ 새 직무설명서 작성</button>
      </div>

      {/* 검색 & 필터 */}
      <div className="sjs-list-filters">
        <div className="sjs-search-box">
          <input
            type="text"
            placeholder="직무명, 직무코드, 부서명으로 검색..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
          <option value="전체">전체 상태</option>
          <option value="활성">활성</option>
          <option value="비활성">비활성</option>
          <option value="검토중">검토중</option>
          <option value="폐지">폐지</option>
        </select>
        <select value={filterDepartment} onChange={e => setFilterDepartment(e.target.value)}>
          {departments.map(d => <option key={d} value={d}>{d === '전체' ? '전체 부서' : d}</option>)}
        </select>
      </div>

      {/* 목록 테이블 */}
      {filteredItems.length === 0 ? (
        <div className="sjs-empty-list">
          <p>표시할 직무설명서가 없습니다.</p>
          {items.length === 0 && (
            <button className="sjs-btn-create" onClick={onCreate}>첫 번째 직무설명서를 작성하세요</button>
          )}
        </div>
      ) : (
        <div className="sjs-view-table">
          <table>
            <thead>
              <tr>
                <th>직무 코드</th>
                <th>직무명</th>
                <th>부서</th>
                <th>등급</th>
                <th>고용 형태</th>
                <th>상태</th>
                <th>최종 수정일</th>
                <th>버전</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map(item => (
                <tr key={item.id} className="sjs-list-row" onClick={() => onSelect(item)}>
                  <td className="sjs-code">{item.jobCode}</td>
                  <td><strong>{item.jobTitle}</strong></td>
                  <td>{item.department}</td>
                  <td>{item.jobGrade}</td>
                  <td>{item.employmentType}</td>
                  <td><span className={`sjs-status-badge ${getStatusClass(item.status)}`}>{item.status}</span></td>
                  <td>{item.updatedAt || '-'}</td>
                  <td>v{item.version}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default SjsList;
