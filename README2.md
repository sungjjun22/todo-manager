# 📋 Todo Manager - 통합 할일 관리 시스템

> 개인 할일부터 업무 관리까지, 하나의 앱에서 모든 Task를 체계적으로 관리하는 모던 웹 애플리케이션

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-593D88?style=for-the-badge&logo=zustand&logoColor=white)

## 🎯 프로젝트 개요

**Todo Manager**는 개인의 간단한 할일 관리부터 팀의 복잡한 업무 추적까지 지원하는 통합 관리 시스템입니다.
단일 애플리케이션에서 **탭 방식**으로 두 가지 모드를 제공하여, 사용자의 다양한 니즈를 충족합니다.

### 🎨 핵심 컨셉
- **🏠 개인 할일**: 빠르고 간편한 일상 TODO 관리
- **💼 업무 관리**: 상세한 프로젝트 업무 추적 및 협업
- **🔄 모드 전환**: 탭 클릭으로 즉시 전환 가능
- **📊 통합 대시보드**: 전체 현황을 한눈에 파악

## ✨ 주요 기능

### 🏠 개인 할일 모드
- ✅ **빠른 할일 추가**: 간단한 텍스트 입력으로 즉시 등록
- 🔘 **원클릭 완료**: 체크박스로 직관적인 상태 변경
- 🔍 **스마트 필터링**: 전체/진행중/완료 상태별 필터
- ✏️ **인라인 편집**: 클릭해서 바로 수정 가능
- 📊 **실시간 통계**: 완료율과 진행 현황 표시

### 💼 업무 관리 모드
- 📝 **상세 업무 등록**: 제목, 설명, 담당자, 카테고리, 우선순위 등 체계적 관리
- 🔄 **워크플로우 관리**: 대기 → 진행중 → 완료/보류 상태 추적
- 📈 **진행률 추적**: 0-100% 시각적 진행 상황 모니터링
- 🎯 **우선순위 시스템**: 낮음/보통/높음/긴급 4단계 분류
- 📋 **카테고리 분류**: 개발/유지보수/분석/회의 등 9가지 업무 유형
- 👥 **담당자 관리**: 개인별 업무 할당 및 추적
- 📅 **일정 관리**: 요청일자, 예정일자, 완료일자 추적
- 📊 **업무 대시보드**: 카테고리별, 담당자별, 우선순위별 통계

### 🎨 사용자 경험 (UX)
- 🔄 **탭 방식 전환**: 클릭 한 번으로 모드 변경
- 📱 **반응형 디자인**: 모바일/태블릿/데스크톱 최적화
- 🎭 **부드러운 애니메이션**: 모든 상호작용에 자연스러운 전환 효과
- 🌈 **직관적 색상 코딩**: 상태별, 우선순위별 시각적 구분
- ⚡ **실시간 업데이트**: 모든 변경사항 즉시 반영

## 🛠 기술 스택

### Core Technologies
- **React 18** - 컴포넌트 기반 사용자 인터페이스
- **TypeScript 5** - 타입 안전성과 개발 경험 향상
- **Vite** - 빠른 개발 서버 및 최적화된 빌드

### State Management
- **Zustand** - 가벼운 상태 관리 (Redux 대안)
- **React Hook Form** - 성능 최적화된 폼 관리
- **Yup** - 스키마 기반 폼 유효성 검사

### Styling & UI
- **Tailwind CSS** - 유틸리티 우선 CSS 프레임워크
- **Lucide React** - 일관된 아이콘 시스템

### Development Tools
- **ESLint** - 코드 품질 관리
- **PostCSS** - CSS 후처리 및 최적화

## 🏗 아키텍처 설계

### 📁 프로젝트 구조
```
src/
├── types/                    # 📝 TypeScript 타입 정의
│   ├── todo.ts              #    개인 할일 타입
│   └── worklog.ts           #    업무 관리 타입
├── store/                    # 🗄️ 상태 관리 (Zustand)
│   ├── todoStore.ts         #    개인 할일 스토어
│   └── worklogStore.ts      #    업무 관리 스토어
├── components/               # 🧩 UI 컴포넌트
│   ├── todo/                #    개인 할일 컴포넌트
│   │   ├── TodoForm.tsx     #      할일 추가 폼
│   │   ├── TodoItem.tsx     #      개별 할일 항목
│   │   ├── TodoList.tsx     #      할일 목록 컨테이너
│   │   └── TodoFilter.tsx   #      필터링 UI
│   ├── worklog/             #    업무 관리 컴포넌트
│   │   ├── WorkForm.tsx     #      업무 등록 폼
│   │   └── WorkList.tsx     #      업무 목록 및 대시보드
│   └── common/              #    공통 컴포넌트
│       └── ModeSelector.tsx #      모드 전환 탭
└── App.tsx                   # 🏠 메인 애플리케이션
```

### 🎯 설계 원칙

#### 1. **관심사 분리 (Separation of Concerns)**
```typescript
// 개인 할일과 업무 관리를 완전히 분리
// 각각 독립적인 타입, 스토어, 컴포넌트 보유
개인 할일: types/todo.ts + store/todoStore.ts + components/todo/
업무 관리: types/worklog.ts + store/worklogStore.ts + components/worklog/
```

#### 2. **타입 안전성 (Type Safety)**
```typescript
// 엄격한 TypeScript 타입 정의로 런타임 에러 방지
interface WorkTask {
  id: string;
  title: string;
  status: 'pending' | 'in-progress' | 'completed' | 'on-hold' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  // ... 모든 필드에 정확한 타입 지정
}
```

#### 3. **컴포넌트 재사용성 (Reusability)**
```typescript
// Props 인터페이스로 명확한 API 정의
interface WorkFormProps {
  onClose?: () => void;
  editingTask?: WorkTask;
}
```

#### 4. **상태 관리 최적화 (State Optimization)**
```typescript
// Zustand 선택적 구독으로 불필요한 리렌더링 방지
const tasks = useWorklogStore(state => state.getFilteredTasks());
const addTask = useWorklogStore(state => state.addTask);
```

## 🔄 데이터 흐름 (Data Flow)

### 단방향 데이터 흐름
```mermaid
graph TD
    A[사용자 액션] --> B[컴포넌트 이벤트]
    B --> C[Zustand 액션 호출]
    C --> D[스토어 상태 업데이트]
    D --> E[구독 중인 컴포넌트 리렌더링]
    E --> F[UI 자동 업데이트]
```

### 모드별 독립적 데이터 관리
```typescript
// 개인 할일 데이터
useTodoStore → {
  todos: Todo[]           // 간단한 할일 목록
  filter: FilterType      // 전체/진행중/완료
  addTodo, toggleTodo, deleteTodo
}

// 업무 관리 데이터  
useWorklogStore → {
  tasks: WorkTask[]       // 상세한 업무 목록
  filter: WorkFilter      // 다중 조건 필터
  addTask, updateTask, changeTaskStatus
}
```

## 🎮 사용 방법

### 개인 할일 관리
1. **"개인 할일"** 탭 선택
2. **"할일 추가"** 버튼으로 새 할일 등록
3. **체크박스** 클릭으로 완료/미완료 토글
4. **텍스트 클릭**으로 인라인 편집
5. **필터 탭**으로 상태별 조회

### 업무 관리
1. **"업무 관리"** 탭 선택
2. **"업무 등록"** 버튼으로 상세 정보 입력
    - 제목, 설명, 담당자 (필수)
    - 카테고리, 우선순위, 예정일자 (선택)
3. **상태 버튼**으로 워크플로우 진행
    - "시작" → "완료" or "보류"
4. **진행률 바**로 시각적 현황 파악
5. **통계 대시보드**로 전체 현황 모니터링

### 모드 전환
- **상단 탭** 클릭으로 즉시 전환
- **각 탭의 숫자**로 항목 개수 확인
- **독립적 데이터** 유지 (서로 영향 없음)

## 🔧 설치 및 실행

### 사전 요구사항
- **Node.js** 18.0.0 이상
- **npm** 9.0.0 이상

### 설치
```bash
# 저장소 클론
git clone <repository-url>
cd todo-manager

# 의존성 설치
npm install
```

### 개발 서버 실행
```bash
npm run dev
```
브라우저에서 `http://localhost:5173` 접속

### 빌드
```bash
npm run build
```

## 🏆 핵심 학습 포인트

### 1. 확장 가능한 아키텍처
```typescript
// 모노레포 스타일의 기능별 분리
// 새로운 기능 추가 시 기존 코드 영향 최소화
src/
├── types/     # 도메인별 타입 분리
├── store/     # 기능별 상태 관리 분리  
├── components/ # 모듈별 컴포넌트 분리
```

### 2. TypeScript 고급 활용
```typescript
// 유니온 타입으로 제한된 값 집합
type WorkStatus = 'pending' | 'in-progress' | 'completed' | 'on-hold' | 'cancelled';

// 조건부 타입으로 유연한 API
type CreateWorkTaskInput = Omit<WorkTask, 'id' | 'createdAt' | 'updatedAt'>;

// 레코드 타입으로 매핑 구조
const WORK_STATUS_LABELS: Record<WorkStatus, string> = { ... };
```

### 3. 상태 관리 패턴
```typescript
// Zustand의 간결한 상태 관리
const useWorklogStore = create<WorklogStore>((set, get) => ({
  tasks: [],
  addTask: (task) => set(state => ({ 
    tasks: [task, ...state.tasks] 
  })),
  getFilteredTasks: () => {
    // 복잡한 필터링 로직을 스토어에서 처리
  }
}));
```

### 4. 컴포넌트 설계 패턴
```typescript
// Props 인터페이스로 명확한 API
interface WorkFormProps {
  onClose?: () => void;          // 선택적 콜백
  editingTask?: WorkTask;        // 선택적 편집 모드
}

// 제어 컴포넌트 패턴
const [title, setTitle] = useState('');
const handleSubmit = (e: React.FormEvent) => { ... };
```

### 5. 성능 최적화 기법
```typescript
// Zustand 선택적 구독으로 리렌더링 최적화
const tasks = useWorklogStore(state => state.getFilteredTasks());  // 필터된 데이터만
const addTask = useWorklogStore(state => state.addTask);           // 액션만

// React Hook Form으로 폼 성능 최적화
const { register, handleSubmit } = useForm<FormData>({
  resolver: yupResolver(schema)  // 유효성 검사 최적화
});
```

## 📊 기능 비교표

| 기능 | 개인 할일 모드 | 업무 관리 모드 |
|------|----------------|----------------|
| **입력 필드** | 제목만 | 제목, 설명, 담당자, 카테고리, 우선순위 등 |
| **상태 관리** | 완료/미완료 (2단계) | 대기/진행중/완료/보류/취소 (5단계) |
| **진행률** | ❌ | ✅ 0-100% 시각적 표시 |
| **필터링** | 기본 (3가지) | 고급 (다중 조건) |
| **통계** | 기본 개수 | 상세 대시보드 |
| **사용 사례** | 개인 메모, 쇼핑 목록 | 프로젝트 업무, 팀 협업 |
| **데이터 복잡도** | 단순 | 복합 |
| **UI 복잡도** | 미니멀 | 상세 |

## 🚀 향후 개선 계획

### 🎯 단기 목표 (1-2주)
- [ ] **WorkLog 필터링 강화** - 담당자, 카테고리, 날짜 범위별 필터
- [ ] **업무 수정 기능** - 등록된 업무의 상세 정보 수정
- [ ] **검색 기능** - 제목, 설명, 담당자명으로 검색
- [ ] **정렬 기능** - 날짜, 우선순위, 진행률별 정렬

### 🔥 중기 목표 (1개월)
- [ ] **로컬 스토리지 연동** - 브라우저 새로고침 시 데이터 유지
- [ ] **드래그 앤 드롭** - 칸반 보드 스타일 상태 변경
- [ ] **캘린더 뷰** - 월/주/일 단위 일정 관리
- [ ] **데이터 내보내기** - CSV, JSON 형태 백업

### 🌟 장기 목표 (2-3개월)
- [ ] **실시간 협업** - WebSocket 기반 팀 동기화
- [ ] **알림 시스템** - 마감일 알림, 상태 변경 알림
- [ ] **모바일 앱** - React Native 기반 크로스 플랫폼
- [ ] **클라우드 동기화** - 여러 기기 간 데이터 동기화

### 📈 고급 분석 기능
- [ ] **업무 효율성 분석** - 평균 처리 시간, 병목 구간 분석
- [ ] **팀 성과 대시보드** - 담당자별 생산성 지표
- [ ] **예측 분석** - 완료 예상 시기, 리소스 필요량 예측
- [ ] **자동화 워크플로우** - 조건 기반 자동 상태 변경

## 🎨 디자인 시스템

### 색상 팔레트
- **Primary Blue**: 개인 할일 모드 (`#3B82F6`)
- **Primary Purple**: 업무 관리 모드 (`#8B5CF6`)
- **Success Green**: 완료 상태 (`#10B981`)
- **Warning Orange**: 진행중 상태 (`#F59E0B`)
- **Danger Red**: 긴급/취소 상태 (`#EF4444`)

### 타이포그래피
- **제목**: `text-xl font-semibold` (Tailwind)
- **본문**: `text-sm text-gray-600` (Tailwind)
- **강조**: `font-medium text-gray-900` (Tailwind)

### 컴포넌트 일관성
- **버튼**: 일관된 `px-4 py-2` 패딩과 `rounded-lg` 모서리
- **카드**: 통일된 `shadow-sm border` 스타일
- **입력 필드**: 공통 `focus:ring-2 focus:ring-blue-500` 포커스

## 📚 학습 참고 자료

### React & TypeScript
- [React 공식 문서](https://react.dev/)
- [TypeScript 핸드북](https://www.typescriptlang.org/docs/)
- [React TypeScript 치트시트](https://react-typescript-cheatsheet.netlify.app/)

### 상태 관리
- [Zustand GitHub](https://github.com/pmndrs/zustand)
- [React Hook Form 문서](https://react-hook-form.com/)
- [상태 관리 라이브러리 비교](https://www.npmtrends.com/redux-vs-zustand-vs-jotai)

### 스타일링 & UI
- [Tailwind CSS 문서](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev/)
- [Headless UI 컴포넌트](https://headlessui.com/)

### 아키텍처 & 패턴
- [클린 아키텍처 in React](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [React 컴포넌트 설계 패턴](https://kentcdodds.com/blog/compound-components-with-react-hooks)

## 👨‍💻 개발 경험

### 🎯 프로젝트 특징
- **실무 즉시 활용 가능**: 개인 및 팀 업무에 바로 적용
- **확장성 고려 설계**: 새 기능 추가 시 기존 코드 영향 최소화
- **타입 안전성 보장**: 컴파일 타임 에러 검증으로 안정성 향상
- **성능 최적화**: 선택적 구독과 메모이제이션으로 최적화

### 💡 기술적 의사결정
- **Zustand 선택 이유**: Redux 대비 보일러플레이트 85% 감소
- **모노레포 구조**: 기능별 독립성과 확장성 확보
- **TypeScript 엄격 모드**: 런타임 에러 사전 방지
- **Tailwind CSS**: 일관된 디자인 시스템과 빠른 개발

### 🔧 문제 해결 경험
- **PostCSS 설정 이슈**: Tailwind 최신 버전 호환성 문제 해결
- **타입 충돌 문제**: 기존 코드와의 충돌 없는 점진적 확장
- **상태 관리 복잡성**: 두 개의 독립적 스토어로 관심사 분리
- **컴포넌트 재사용성**: Props 인터페이스 설계로 유연성 확보

---

*"좋은 코드는 읽기 쉬운 코드다. 더 좋은 코드는 확장하기 쉬운 코드다."*

**Todo Manager**는 단순한 할일 관리를 넘어서, 실제 업무 환경에서 바로 활용할 수 있는 실용적인 도구로 설계되었습니다. 개인의 일상적인 TODO부터 팀의 복잡한 프로젝트 관리까지, 하나의 애플리케이션에서 seamless하게 처리할 수 있습니다.