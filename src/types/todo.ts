// ✅ 기존 기본 Todo 인터페이스 (유지)
export interface Todo {
    id: number;
    text: string;
    completed: boolean;
    createdAt: string;
}

// 왜 Interface를 선택했을까?
// 1. 객체 구조 정의에 최적화
// 2. 확장 가능성 (extends 키워드로 상속)
// 3. 선언 병합(Declaration Merging) 지원
// 4. 더 나은 에러 메시지

// ✅ Union Type 사용 (FilterType)
export type FilterType = 'all' | 'active' | 'completed';

// 왜 Type을 선택했을까?
// 1. 유니온 타입은 type 키워드가 더 자연스러움
// 2. 제한된 값 집합을 명확하게 표현
// 3. 불변 값들의 조합

export interface TodoStats {
    total: number;
    active: number;
    completed: number;
}

/**
 * WORKLOG-MANAGER TYPE
 * */
// 🆕 앱 모드 타입
export type AppMode = 'personal' | 'work';

// 🆕 업무 관리용 확장 타입들
export type TaskStatus = 'pending' | 'in-progress' | 'completed' | 'on-hold' | 'cancelled';
export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type TaskCategory =
    | 'development'     // 개발
    | 'maintenance'     // 유지보수
    | 'analysis'        // 분석
    | 'meeting'         // 회의
    | 'documentation'   // 문서화
    | 'support'         // 지원
    | 'testing'         // 테스트
    | 'deployment'      // 배포
    | 'other';          // 기타

// 🆕 업무용 확장 Todo (기본 Todo 확장)
export interface WorkTask extends Todo {
    // 기본 Todo 필드들 상속: id, text, completed, createdAt

    // 추가 업무 관리 필드들
    description: string;              // 상세 설명
    detailContent?: string;           // 세부 내용

    // 일자 관리
    requestDate: string;              // 요청일자
    completedDate?: string;           // 완료일자
    dueDate?: string;                 // 예정일자

    // 담당자 정보
    assignee: string;                 // 담당자
    requester?: string;               // 요청자

    // 분류 및 상태
    category: TaskCategory;           // 업무 분류
    priority: Priority;               // 우선순위
    status: TaskStatus;               // 상세 상태 (completed 대신 사용)
    progress: number;                 // 진행률 (0-100)

    // 추가 정보
    tags: string[];                   // 태그
    path?: string;                    // 경로
    notes?: string;                   // 비고
    estimatedDuration?: number;       // 예상 소요시간

    // 메타데이터
    updatedAt: string;                // 수정 시간
    createdBy: string;                // 생성자
}

// 🆕 통합 Todo 타입 (둘 다 처리 가능)
export type UnifiedTodo = Todo | WorkTask;

// 🆕 타입 가드 함수들
export const isWorkTask = (todo: UnifiedTodo): todo is WorkTask => {
    return 'assignee' in todo && 'category' in todo;
};

export const isSimpleTodo = (todo: UnifiedTodo): todo is Todo => {
    return !isWorkTask(todo);
};

// 🆕 업무 생성용 타입
export type CreateWorkTaskInput = Omit<WorkTask, 'id' | 'createdAt' | 'updatedAt'>;

// 🆕 업무 수정용 타입
export type UpdateWorkTaskInput = Partial<Omit<WorkTask, 'id' | 'createdAt' | 'createdBy'>> & {
    updatedAt: string;
};

// 🆕 확장된 필터 타입
export interface ExtendedFilter {
    // 기본 필터 (개인 할일용)
    mode: AppMode;
    filter: FilterType;
    searchText?: string;

    // 고급 필터 (업무용)
    status?: TaskStatus[];
    category?: TaskCategory[];
    priority?: Priority[];
    assignee?: string[];
    dateRange?: {
        start: string;
        end: string;
    };
}

// 🆕 확장된 통계 타입
export interface ExtendedStats {
    // 기본 통계
    personal: TodoStats;

    // 업무 통계
    work: {
        totalTasks: number;
        byStatus: Record<TaskStatus, number>;
        byCategory: Record<TaskCategory, number>;
        byPriority: Record<Priority, number>;
        byAssignee: Record<string, number>;
        completionRate: number;
        averageCompletionDays: number;
    };

    // 전체 통계
    overall: {
        totalItems: number;
        completedItems: number;
        completionRate: number;
    };
}

// 🆕 정렬 옵션
export type SortField = 'createdAt' | 'text' | 'requestDate' | 'completedDate' | 'priority' | 'progress';
export type SortDirection = 'asc' | 'desc';

export interface SortOption {
    field: SortField;
    direction: SortDirection;
}

// 🆕 뷰 타입
export type ViewType = 'list' | 'calendar' | 'kanban' | 'analytics';