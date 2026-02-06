# 인사 노무 자동화 시스템

SJS Component 기반의 현대적인 인사 노무 관리 플랫폼

## 🚀 주요 기능

- **직원 데이터 처리**: 직원 정보를 효율적으로 관리
- **근태 관리**: 출퇴근 시간 자동 기록 및 관리
- **급여 계산**: 근무 시간 기반 자동 급여 계산 (세금 포함)

## 📦 설치 방법

```bash
npm install
```

## 🏃 실행 방법

```bash
npm start
```

서버가 기본적으로 포트 3000에서 실행됩니다.
브라우저에서 `http://localhost:3000`으로 접속하세요.

## 🏗️ 프로젝트 구조

```
/workspace
├── src/
│   └── components/
│       ├── SjsComponent.js    # 핵심 SJS 컴포넌트
│       └── index.js            # 컴포넌트 진입점
├── public/
│   └── index.html              # 웹 인터페이스
├── server.js                   # Express 서버
├── package.json
└── README.md
```

## 🔧 SJS Component API

### 초기화
```javascript
const sjsComponent = new SjsComponent(config);
sjsComponent.initialize();
```

### 직원 데이터 처리
```javascript
sjsComponent.processEmployeeData(employeeData);
```

### 근태 관리
```javascript
sjsComponent.manageAttendance(employeeId, attendanceRecord);
```

### 급여 계산
```javascript
sjsComponent.calculateSalary(employeeId, workHours, hourlyRate);
```

## 📡 REST API 엔드포인트

- `GET /` - 시스템 정보
- `GET /api/status` - 컴포넌트 상태 확인
- `POST /api/employees/process` - 직원 데이터 처리
- `POST /api/attendance` - 근태 기록
- `POST /api/salary/calculate` - 급여 계산

## 🎨 기술 스택

- **Backend**: Node.js, Express
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Component**: SJS (Simple JavaScript) Component

## 📝 라이선스

MIT
