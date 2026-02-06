/**
 * SJS Component - 인사 노무 자동화 시스템의 핵심 컴포넌트
 * Simple JavaScript Component for HR Automation
 */

class SjsComponent {
  constructor(config = {}) {
    this.config = {
      name: config.name || 'SjsComponent',
      version: config.version || '1.0.0',
      features: config.features || []
    };
    this.initialized = false;
  }

  /**
   * 컴포넌트 초기화
   */
  initialize() {
    if (this.initialized) {
      console.warn('Component already initialized');
      return this;
    }

    console.log(`Initializing ${this.config.name} v${this.config.version}`);
    this.initialized = true;
    return this;
  }

  /**
   * 직원 데이터 처리
   */
  processEmployeeData(employeeData) {
    if (!this.initialized) {
      throw new Error('Component not initialized. Call initialize() first.');
    }

    if (!employeeData || typeof employeeData !== 'object') {
      throw new Error('Invalid employee data');
    }

    return {
      processed: true,
      timestamp: new Date().toISOString(),
      data: employeeData
    };
  }

  /**
   * 근태 관리 기능
   */
  manageAttendance(employeeId, attendanceRecord) {
    if (!this.initialized) {
      throw new Error('Component not initialized');
    }

    return {
      employeeId,
      record: attendanceRecord,
      status: 'recorded',
      timestamp: new Date().toISOString()
    };
  }

  /**
   * 급여 계산 기능
   */
  calculateSalary(employeeId, workHours, hourlyRate) {
    if (!this.initialized) {
      throw new Error('Component not initialized');
    }

    const baseSalary = workHours * hourlyRate;
    const tax = baseSalary * 0.1; // 10% 세금
    const netSalary = baseSalary - tax;

    return {
      employeeId,
      workHours,
      hourlyRate,
      baseSalary,
      tax,
      netSalary,
      calculatedAt: new Date().toISOString()
    };
  }

  /**
   * 컴포넌트 상태 확인
   */
  getStatus() {
    return {
      initialized: this.initialized,
      config: this.config,
      timestamp: new Date().toISOString()
    };
  }

  /**
   * 컴포넌트 리셋
   */
  reset() {
    this.initialized = false;
    console.log('Component has been reset');
    return this;
  }
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = SjsComponent;
}

// Export for browser
if (typeof window !== 'undefined') {
  window.SjsComponent = SjsComponent;
}
