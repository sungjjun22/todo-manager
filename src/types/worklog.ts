// WorkLog 전용 타입 정의

// 업무 상태
export type WorkStatus = 'pending' | 'in-progress' | 'completed' | 'on-hold' | 'cancelled';

// 우선순위
export type WorkPriority = 'low' | 'medium' | 'high' | 'urgent';

// 업무 카테고리
export type WorkCategory =
    | 'development'     // 개발
    | 'maintenance'     // 유지보수
    | 'analysis'        // 분석
    | 'meeting'         // 회의
    | 'documentation'   // 문서화
    | 'support'         // 지원
    | 'testing'         // 테스트
    | 'deployment'      // 배포
    | 'other';          // 기타

// 메인 WorkTask 인터페이스
export interface WorkTask {
    // 기본 정보
    id: string;
    title: string;                    // 업무 제목
    description: string;              // 업무 설명
    detailContent?: string;           // 세부 내용

    // 일정 정보
    requestDate: string;              // 요청일자 (ISO string)
    completedDate?: string;           // 완료일자 (ISO string)
    dueDate?: string;                 // 예정일자 (ISO string)
    estimatedDuration?: number;       // 예상 소요시간 (시간 단위)

    // 담당자 정보
    assignee: string;                 // 담당자
    requester?: string;               // 요청자

    // 분류 및 상태
    category: WorkCategory;           // 업무 분류
    priority: WorkPriority;           // 우선순위
    status: WorkStatus;               // 진행 상태
    progress: number;                 // 진행률 (0-100)

    // 추가 정보
    tags: string[];                   // 태그 배열
    path?: string;                    // 경로 (파일 경로, URL 등)
    notes?: string;                   // 비고

    // 메타데이터
    createdAt: string;                // 생성 시간
    updatedAt: string;                // 수정 시간
    createdBy: string;                // 생성자
}

// WorkTask 생성을 위한 입력 타입
export type CreateWorkTaskInput = Omit<WorkTask, 'id' | 'createdAt' | 'updatedAt'>;

// WorkTask 수정을 위한 타입
export type UpdateWorkTaskInput = Partial<Omit<WorkTask, 'id' | 'createdAt' | 'createdBy'>> & {
    updatedAt: string;
};

// WorkLog 필터 타입
export interface WorkFilter {
    status?: WorkStatus[];
    category?: WorkCategory[];
    priority?: WorkPriority[];
    assignee?: string[];
    dateRange?: {
        start: string;
        end: string;
    };
    searchText?: string;
}

// 정렬 옵션
export type WorkSortField = 'requestDate' | 'completedDate' | 'priority' | 'progress' | 'title';
export type WorkSortDirection = 'asc' | 'desc';

export interface WorkSortOption {
    field: WorkSortField;
    direction: WorkSortDirection;
}

// WorkLog 통계 타입
export interface WorkStats {
    // 전체 통계
    totalTasks: number;
    completedTasks: number;
    inProgressTasks: number;
    pendingTasks: number;
    onHoldTasks: number;
    cancelledTasks: number;

    // 완료율
    completionRate: number;

    // 기간별 통계
    tasksThisWeek: number;
    tasksThisMonth: number;
    completedThisWeek: number;
    completedThisMonth: number;

    // 카테고리별 통계
    tasksByCategory: Record<WorkCategory, number>;

    // 담당자별 통계
    tasksByAssignee: Record<string, {
        total: number;
        completed: number;
        inProgress: number;
    }>;

    // 우선순위별 통계
    tasksByPriority: Record<WorkPriority, number>;

    // 평균 처리 시간 (완료된 작업 기준, 일 단위)
    averageCompletionDays: number;
}

// 뷰 타입
export type WorkViewType = 'list' | 'calendar' | 'kanban' | 'analytics';

// 날짜 범위 프리셋
export type WorkDateRangePreset = 'today' | 'yesterday' | 'thisWeek' | 'lastWeek' | 'thisMonth' | 'lastMonth' | 'thisYear' | 'custom';

// 업무 히스토리 (변경 추적용 - 선택사항)
export interface WorkTaskHistory {
    id: string;
    taskId: string;
    action: 'created' | 'updated' | 'status_changed' | 'assigned' | 'completed';
    changes: Record<string, { from: any; to: any }>;
    changedBy: string;
    changedAt: string;
    comment?: string;
}

// 카테고리 및 우선순위 라벨 매핑 (UI용)
export const WORK_CATEGORY_LABELS: Record<WorkCategory, string> = {
    development: '개발',
    maintenance: '유지보수',
    analysis: '분석',
    meeting: '회의',
    documentation: '문서화',
    support: '지원',
    testing: '테스트',
    deployment: '배포',
    other: '기타',
};

export const WORK_PRIORITY_LABELS: Record<WorkPriority, string> = {
    low: '낮음',
    medium: '보통',
    high: '높음',
    urgent: '긴급',
};

export const WORK_STATUS_LABELS: Record<WorkStatus, string> = {
    pending: '대기중',
    'in-progress': '진행중',
    completed: '완료',
    'on-hold': '보류',
    cancelled: '취소',
};

// 색상 매핑 (Tailwind CSS 클래스)
export const WORK_PRIORITY_COLORS: Record<WorkPriority, string> = {
    low: 'bg-blue-100 text-blue-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-orange-100 text-orange-800',
    urgent: 'bg-red-100 text-red-800',
};

export const WORK_STATUS_COLORS: Record<WorkStatus, string> = {
    pending: 'bg-gray-100 text-gray-800',
    'in-progress': 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    'on-hold': 'bg-yellow-100 text-yellow-800',
    cancelled: 'bg-red-100 text-red-800',
};