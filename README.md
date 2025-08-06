# 📝 TodoList - React TypeScript

> 효율적인 할일 관리를 위한 모던 웹 애플리케이션

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## 🎯 프로젝트 개요

React + TypeScript + Zustand + Tailwind CSS로 구현한 현대적인 TodoList 애플리케이션입니다.
클린 아키텍처와 타입 안전성을 중시하여 개발했습니다.

## ✨ 주요 기능

- ✅ **할일 관리**: 추가, 수정, 삭제, 완료 처리
- 🔍 **스마트 필터링**: 전체/진행중/완료 상태별 필터
- 📊 **실시간 통계**: 할일 현황 대시보드
- ⌨️ **키보드 지원**: Enter(저장), Esc(취소) 단축키
- 🎨 **반응형 디자인**: 모바일/데스크톱 최적화
- 🔄 **실시간 동기화**: 상태 변경 즉시 반영
- 🎭 **부드러운 애니메이션**: 사용자 경험 향상

## 🛠 기술 스택

### Core Technologies
- **React 18** - 사용자 인터페이스 라이브러리
- **TypeScript 5** - 타입 안전성과 개발 경험 향상
- **Vite** - 빠른 개발 서버 및 빌드 도구

### State Management
- **Zustand** - 가벼운 상태 관리 라이브러리
- **React Hook Form** - 폼 상태 관리 및 유효성 검사
- **Yup** - 스키마 기반 데이터 유효성 검사

### Styling & UI
- **Tailwind CSS** - 유틸리티 우선 CSS 프레임워크
- **Lucide React** - 모던 아이콘 라이브러리

## 📁 프로젝트 구조

```
src/
├── types/              # 📝 TypeScript 타입 정의
│   └── todo.ts         #    Todo, FilterType, TodoStats 타입
├── store/              # 🗄️ 전역 상태 관리
│   └── todoStore.ts    #    Zustand 스토어 (상태 + 액션)
├── components/         # 🧩 재사용 가능한 UI 컴포넌트
│   ├── TodoForm.tsx    #    할일 추가 폼 컴포넌트
│   ├── TodoItem.tsx    #    개별 할일 항목 컴포넌트
│   ├── TodoList.tsx    #    할일 목록 컨테이너 컴포넌트
│   └── TodoFilter.tsx  #    필터링 및 통계 컴포넌트
├── App.tsx             # 🏠 최상위 애플리케이션 컴포넌트
├── main.tsx            # ⚡ 애플리케이션 진입점
└── index.css           # 🎨 전역 스타일 (Tailwind 포함)
```

## 🏗 아키텍처 설계

### 컴포넌트 계층 구조

```
App.tsx (최상위 - 레이아웃 담당)
├── TodoForm.tsx        # 할일 입력 및 추가
├── TodoFilter.tsx      # 필터링 & 통계 표시
└── TodoList.tsx        # 목록 컨테이너
    └── TodoItem.tsx    # 개별 할일 (동적 렌더링)
```

### 데이터 흐름 (Unidirectional Data Flow)

```mermaid
graph TD
    A[사용자 액션] --> B[컴포넌트 이벤트 핸들러]
    B --> C[Zustand Store 액션 호출]
    C --> D[Store 상태 업데이트]
    D --> E[구독 중인 컴포넌트 리렌더링]
    E --> F[UI 업데이트 완료]
```

### 상태 관리 패턴

```typescript
// 중앙집중식 상태 관리
useTodoStore → {
  상태: todos[], filter
  액션: addTodo, toggleTodo, deleteTodo, editTodo
  계산값: getFilteredTodos(), getTodoStats()
}

// 컴포넌트별 상태 구독 최적화
TodoForm     → addTodo 액션만 구독
TodoList     → getFilteredTodos 계산값 구독  
TodoFilter   → filter, stats, 관련 액션들 구독
TodoItem     → 개별 todo 조작 액션들 구독
```

### 설계 원칙

#### 1. 단일 책임 원칙 (SRP)
- 각 컴포넌트는 하나의 명확한 역할만 담당
- TodoForm: 입력 처리, TodoItem: 개별 조작, TodoFilter: 필터링

#### 2. 관심사 분리 (SoC)
- **비즈니스 로직**: `store/todoStore.ts`
- **타입 정의**: `types/todo.ts`
- **UI 컴포넌트**: `components/`
- **스타일링**: Tailwind CSS 클래스

#### 3. 의존성 역전 원칙 (DIP)
- 컴포넌트는 구체적인 구현이 아닌 추상화(훅)에 의존
- `useTodoStore` 훅을 통한 상태 접근

#### 4. 개방-폐쇄 원칙 (OCP)
- 새로운 기능 추가 시 기존 코드 수정 없이 확장 가능
- 컴포넌트 합성을 통한 기능 확장

## 🔧 설치 및 실행

### 사전 요구사항
- Node.js 18.0.0 이상
- npm 9.0.0 이상

### 설치
```bash
# 저장소 클론
git clone <repository-url>
cd todo-list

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

## 🎮 사용 방법

### 기본 기능
1. **할일 추가**: 입력창에 텍스트 입력 후 + 버튼 클릭 또는 Enter
2. **완료 처리**: 체크박스 클릭으로 완료/미완료 토글
3. **할일 수정**: 텍스트 클릭 또는 편집 버튼으로 인라인 편집
4. **할일 삭제**: 휴지통 버튼으로 개별 삭제

### 고급 기능
- **필터링**: 전체/진행중/완료 탭으로 상태별 필터링
- **일괄 삭제**: 완료된 항목 모두 삭제
- **키보드 단축키**: Enter(저장), Esc(취소)
- **실시간 통계**: 할일 현황 대시보드

## 🏆 핵심 학습 포인트

### TypeScript 활용
```typescript
// 엄격한 타입 정의로 런타임 에러 방지
interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: string;
}

// 유니온 타입으로 제한된 값 집합 정의
type FilterType = 'all' | 'active' | 'completed';
```

### Zustand 상태 관리
```typescript
// 보일러플레이트 없는 간단한 상태 관리
const useTodoStore = create<TodoStore>((set, get) => ({
  todos: [],
  addTodo: (text) => set(state => ({ 
    todos: [newTodo, ...state.todos] 
  }))
}));
```

### React Hook Form 폼 처리
```typescript
// 선언적 폼 관리와 유효성 검사
const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: yupResolver(schema)
});
```

### Tailwind CSS 스타일링
```typescript
// 유틸리티 클래스를 통한 빠른 스타일링
className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm"
```

## 🚀 향후 개선 계획

- [ ] **로컬 스토리지** 연동으로 데이터 지속성
- [ ] **드래그 앤 드롭** 으로 순서 변경
- [ ] **카테고리** 및 **태그** 시스템
- [ ] **마감일** 및 **우선순위** 설정
- [ ] **Spring Boot** 백엔드 API 연동
- [ ] **PWA** 지원으로 오프라인 사용
- [ ] **다크 모드** 지원
- [ ] **다국어** 지원 (i18n)

## 📚 학습 참고 자료

- [React 공식 문서](https://react.dev/)
- [TypeScript 핸드북](https://www.typescriptlang.org/docs/)
- [Zustand 가이드](https://github.com/pmndrs/zustand)
- [React Hook Form 문서](https://react-hook-form.com/)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)

## 👨‍💻 개발자

**기술 스택 학습 목적으로 개발된 프로젝트입니다.**

- React + TypeScript 기반 모던 웹 개발
- 상태 관리 패턴 및 아키텍처 설계
- 컴포넌트 기반 개발 및 재사용성
- 타입 안전성과 개발자 경험 최적화

---

*"좋은 코드는 읽기 쉬운 코드다" - 클린 코드의 원칙을 지키며 개발했습니다.*