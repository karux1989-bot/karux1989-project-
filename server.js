/**
 * 인사 노무 자동화 시스템 서버
 */

const express = require('express');
const path = require('path');
const { SjsComponent } = require('./src/components');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// SJS Component 인스턴스 생성
const sjsComponent = new SjsComponent({
  name: 'HR Automation Component',
  version: '1.0.0',
  features: ['attendance', 'salary', 'employee-management']
});

sjsComponent.initialize();

// Routes
app.get('/', (req, res) => {
  res.json({
    message: '인사 노무 자동화 시스템',
    component: sjsComponent.getStatus()
  });
});

// 직원 데이터 처리 API
app.post('/api/employees/process', (req, res) => {
  try {
    const result = sjsComponent.processEmployeeData(req.body);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 근태 관리 API
app.post('/api/attendance', (req, res) => {
  try {
    const { employeeId, attendanceRecord } = req.body;
    const result = sjsComponent.manageAttendance(employeeId, attendanceRecord);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 급여 계산 API
app.post('/api/salary/calculate', (req, res) => {
  try {
    const { employeeId, workHours, hourlyRate } = req.body;
    const result = sjsComponent.calculateSalary(employeeId, workHours, hourlyRate);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 컴포넌트 상태 확인 API
app.get('/api/status', (req, res) => {
  res.json(sjsComponent.getStatus());
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`SJS Component initialized: ${sjsComponent.getStatus().initialized}`);
});
