/**
 * SJS (사전직무설명서 - Standard Job Specification) 타입 정의
 * 인사 노무 자동화 시스템에서 사용하는 직무설명서 관련 인터페이스
 */

/** 직무 등급 */
export type JobGrade = '사원' | '주임' | '대리' | '과장' | '차장' | '부장' | '이사' | '상무' | '전무' | '부사장' | '사장';

/** 고용 형태 */
export type EmploymentType = '정규직' | '계약직' | '파견직' | '인턴' | '아르바이트';

/** 직무 상태 */
export type JobStatus = '활성' | '비활성' | '검토중' | '폐지';

/** 자격 요건 */
export interface Qualification {
  id: string;
  /** 자격 유형 (학력, 경력, 자격증, 기술 등) */
  type: '학력' | '경력' | '자격증' | '기술' | '기타';
  /** 자격 내용 */
  description: string;
  /** 필수 여부 */
  isRequired: boolean;
}

/** 핵심 성과 지표 (KPI) */
export interface KPI {
  id: string;
  /** 지표명 */
  name: string;
  /** 지표 설명 */
  description: string;
  /** 측정 단위 */
  unit: string;
  /** 목표값 */
  target: string;
  /** 가중치 (%) */
  weight: number;
}

/** 직무 책임 */
export interface JobResponsibility {
  id: string;
  /** 책임 영역 */
  area: string;
  /** 세부 업무 내용 */
  tasks: string[];
  /** 업무 비중 (%) */
  weight: number;
}

/** 근무 조건 */
export interface WorkCondition {
  /** 근무 형태 */
  workType: '사무직' | '현장직' | '영업직' | '연구직' | '기술직';
  /** 근무 시간 */
  workHours: string;
  /** 근무 장소 */
  workLocation: string;
  /** 출장 빈도 */
  travelFrequency: '없음' | '월1회미만' | '월1~2회' | '월3~4회' | '주1회이상';
  /** 재택근무 가능 여부 */
  remoteWorkAvailable: boolean;
}

/** SJS (사전직무설명서) 메인 인터페이스 */
export interface SjsData {
  id: string;
  /** 직무명 */
  jobTitle: string;
  /** 직무 코드 */
  jobCode: string;
  /** 소속 부서 */
  department: string;
  /** 상위 부서 */
  parentDepartment: string;
  /** 직무 등급 */
  jobGrade: JobGrade;
  /** 고용 형태 */
  employmentType: EmploymentType;
  /** 직무 상태 */
  status: JobStatus;
  /** 직무 개요 */
  summary: string;
  /** 직무 목적 */
  purpose: string;
  /** 직무 책임 목록 */
  responsibilities: JobResponsibility[];
  /** 자격 요건 목록 */
  qualifications: Qualification[];
  /** 핵심 성과 지표 목록 */
  kpis: KPI[];
  /** 근무 조건 */
  workCondition: WorkCondition;
  /** 보고 체계 - 직속 상급자 */
  reportsTo: string;
  /** 보고 체계 - 관리 하위 직원 수 */
  directReports: number;
  /** 작성자 */
  createdBy: string;
  /** 작성일 */
  createdAt: string;
  /** 최종 수정일 */
  updatedAt: string;
  /** 승인자 */
  approvedBy: string;
  /** 승인일 */
  approvedAt: string;
  /** 버전 */
  version: number;
}

/** SJS 폼에서 사용할 빈 데이터 생성 */
export const createEmptySjs = (): Omit<SjsData, 'id' | 'createdAt' | 'updatedAt' | 'version'> => ({
  jobTitle: '',
  jobCode: '',
  department: '',
  parentDepartment: '',
  jobGrade: '사원',
  employmentType: '정규직',
  status: '검토중',
  summary: '',
  purpose: '',
  responsibilities: [],
  qualifications: [],
  kpis: [],
  workCondition: {
    workType: '사무직',
    workHours: '09:00 ~ 18:00',
    workLocation: '',
    travelFrequency: '없음',
    remoteWorkAvailable: false,
  },
  reportsTo: '',
  directReports: 0,
  createdBy: '',
  approvedBy: '',
  approvedAt: '',
});
