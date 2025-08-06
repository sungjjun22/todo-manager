import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type {
    WorkTask,
    CreateWorkTaskInput,
    UpdateWorkTaskInput,
    WorkFilter,
    WorkSortOption,
    WorkStats,
    WorkStatus,
    WorkCategory,
    WorkPriority,
    WorkViewType
} from '../types/worklog';

// WorkLog 스토어 인터페이스
interface WorklogStore {
    // 상태
    tasks: WorkTask[];
    selectedTask: WorkTask | null;
    isLoading: boolean;
    error: string | null;

    // 필터 및 정렬
    filter: WorkFilter;
    sortOption: WorkSortOption;

    // 뷰 설정
    currentView: WorkViewType;

    // 기본 CRUD 액션
    addTask: (taskInput: CreateWorkTaskInput) => void;
    updateTask: (id: string, updates: UpdateWorkTaskInput) => void;
    deleteTask: (id: string) => void;
    duplicateTask: (id: string) => void;

    // 상태 변경 액션
    changeTaskStatus: (id: string, status: WorkStatus) => void;
    updateTaskProgress: (id: string, progress: number) => void;
    completeTask: (id: string) => void;

    // 선택 및 UI 액션
    selectTask: (task: WorkTask | null) => void;
    setCurrentView: (view: WorkViewType) => void;

    // 필터링 및 정렬 액션
    setFilter: (filter: Partial<WorkFilter>) => void;
    clearFilter: () => void;
    setSortOption: (sortOption: WorkSortOption) => void;

    // 계산된 값들
    getFilteredTasks: () => WorkTask[];
    getTasksByDate: (date: string) => WorkTask[];
    getTasksByAssignee: (assignee: string) => WorkTask[];
    getTasksByCategory: (category: WorkCategory) => WorkTask[];
    getStats: () => WorkStats;

    // 검색 기능
    searchTasks: (query: string) => WorkTask[];

    // 일괄 작업
    bulkUpdateStatus: (taskIds: string[], status: WorkStatus) => void;
    bulkDelete: (taskIds: string[]) => void;

    // 데이터 관리
    exportTasks: (format: 'json' | 'csv') => string;
    importTasks: (data: WorkTask[]) => void;
    clearAllTasks: () => void;
}

// 초기 필터 상태
const initialFilter: WorkFilter = {
    status: undefined,
    category: undefined,
    priority: undefined,
    assignee: undefined,
    dateRange: undefined,
    searchText: undefined,
};

// 초기 정렬 옵션
const initialSortOption: WorkSortOption = {
    field: 'requestDate',
    direction: 'desc'
};

// 유틸리티 함수들
const generateId = (): string => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

const createTimestamp = (): string => {
    return new Date().toISOString();
};

// WorkLog Zustand 스토어 생성
const useWorklogStore = create<WorklogStore>()(
    devtools(
        (set, get) => ({
            // 초기 상태
            tasks: [],
            selectedTask: null,
            isLoading: false,
            error: null,
            filter: initialFilter,
            sortOption: initialSortOption,
            currentView: 'list',

            // 업무 추가
            addTask: (taskInput: CreateWorkTaskInput) => {
                const newTask: WorkTask = {
                    ...taskInput,
                    id: generateId(),
                    createdAt: createTimestamp(),
                    updatedAt: createTimestamp(),
                };

                set((state) => ({
                    tasks: [newTask, ...state.tasks],
                    error: null
                }));
            },

            // 업무 수정
            updateTask: (id: string, updates: UpdateWorkTaskInput) => {
                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === id
                            ? {
                                ...task,
                                ...updates,
                                updatedAt: createTimestamp()
                            }
                            : task
                    ),
                    selectedTask: state.selectedTask?.id === id
                        ? { ...state.selectedTask, ...updates, updatedAt: createTimestamp() }
                        : state.selectedTask,
                    error: null
                }));
            },

            // 업무 삭제
            deleteTask: (id: string) => {
                set((state) => ({
                    tasks: state.tasks.filter((task) => task.id !== id),
                    selectedTask: state.selectedTask?.id === id ? null : state.selectedTask,
                    error: null
                }));
            },

            // 업무 복제
            duplicateTask: (id: string) => {
                const originalTask = get().tasks.find(task => task.id === id);
                if (!originalTask) return;

                const duplicatedTask: WorkTask = {
                    ...originalTask,
                    id: generateId(),
                    title: `${originalTask.title} (복사본)`,
                    status: 'pending',
                    progress: 0,
                    completedDate: undefined,
                    createdAt: createTimestamp(),
                    updatedAt: createTimestamp(),
                };

                set((state) => ({
                    tasks: [duplicatedTask, ...state.tasks]
                }));
            },

            // 상태 변경
            changeTaskStatus: (id: string, status: WorkStatus) => {
                const updates: UpdateWorkTaskInput = {
                    status,
                    updatedAt: createTimestamp()
                };

                // 완료 상태로 변경 시 완료일자와 진행률 자동 설정
                if (status === 'completed') {
                    updates.completedDate = createTimestamp();
                    updates.progress = 100;
                } else if (status === 'in-progress') {
                    updates.completedDate = undefined;
                    // 진행중 상태에서는 진행률을 그대로 유지
                } else {
                    updates.completedDate = undefined;
                    if (status === 'pending') {
                        updates.progress = 0;
                    }
                }

                get().updateTask(id, updates);
            },

            // 진행률 업데이트
            updateTaskProgress: (id: string, progress: number) => {
                const clampedProgress = Math.max(0, Math.min(100, progress));
                let status: WorkStatus = 'in-progress';

                if (clampedProgress === 0) status = 'pending';
                else if (clampedProgress === 100) status = 'completed';

                get().updateTask(id, {
                    progress: clampedProgress,
                    status,
                    completedDate: clampedProgress === 100 ? createTimestamp() : undefined,
                    updatedAt: createTimestamp()
                });
            },

            // 업무 완료
            completeTask: (id: string) => {
                get().changeTaskStatus(id, 'completed');
            },

            // 업무 선택
            selectTask: (task: WorkTask | null) => {
                set({ selectedTask: task });
            },

            // 뷰 변경
            setCurrentView: (view: WorkViewType) => {
                set({ currentView: view });
            },

            // 필터 설정
            setFilter: (newFilter: Partial<WorkFilter>) => {
                set((state) => ({
                    filter: { ...state.filter, ...newFilter }
                }));
            },

            // 필터 초기화
            clearFilter: () => {
                set({ filter: initialFilter });
            },

            // 정렬 옵션 설정
            setSortOption: (sortOption: WorkSortOption) => {
                set({ sortOption });
            },

            // 필터링된 업무 목록 반환
            getFilteredTasks: (): WorkTask[] => {
                const { tasks, filter, sortOption } = get();
                let filteredTasks = [...tasks];

                // 상태 필터
                if (filter.status && filter.status.length > 0) {
                    filteredTasks = filteredTasks.filter(task =>
                        filter.status!.includes(task.status)
                    );
                }

                // 카테고리 필터
                if (filter.category && filter.category.length > 0) {
                    filteredTasks = filteredTasks.filter(task =>
                        filter.category!.includes(task.category)
                    );
                }

                // 우선순위 필터
                if (filter.priority && filter.priority.length > 0) {
                    filteredTasks = filteredTasks.filter(task =>
                        filter.priority!.includes(task.priority)
                    );
                }

                // 담당자 필터
                if (filter.assignee && filter.assignee.length > 0) {
                    filteredTasks = filteredTasks.filter(task =>
                        filter.assignee!.includes(task.assignee)
                    );
                }

                // 날짜 범위 필터
                if (filter.dateRange) {
                    filteredTasks = filteredTasks.filter(task => {
                        const taskDate = new Date(task.requestDate);
                        const startDate = new Date(filter.dateRange!.start);
                        const endDate = new Date(filter.dateRange!.end);
                        return taskDate >= startDate && taskDate <= endDate;
                    });
                }

                // 텍스트 검색
                if (filter.searchText && filter.searchText.trim()) {
                    const searchLower = filter.searchText.toLowerCase();
                    filteredTasks = filteredTasks.filter(task =>
                        task.title.toLowerCase().includes(searchLower) ||
                        task.description.toLowerCase().includes(searchLower) ||
                        task.assignee.toLowerCase().includes(searchLower) ||
                        (task.detailContent && task.detailContent.toLowerCase().includes(searchLower)) ||
                        (task.notes && task.notes.toLowerCase().includes(searchLower))
                    );
                }

                // 정렬
                filteredTasks.sort((a, b) => {
                    const { field, direction } = sortOption;
                    let aValue: any = a[field];
                    let bValue: any = b[field];

                    // 날짜 필드는 Date로 변환
                    if (field.includes('Date')) {
                        aValue = new Date(aValue || 0);
                        bValue = new Date(bValue || 0);
                    }

                    if (aValue < bValue) return direction === 'asc' ? -1 : 1;
                    if (aValue > bValue) return direction === 'asc' ? 1 : -1;
                    return 0;
                });

                return filteredTasks;
            },

            // 특정 날짜의 업무들
            getTasksByDate: (date: string): WorkTask[] => {
                const { tasks } = get();
                const targetDate = new Date(date).toDateString();

                return tasks.filter(task => {
                    const requestDate = new Date(task.requestDate).toDateString();
                    const completedDate = task.completedDate ? new Date(task.completedDate).toDateString() : null;

                    return requestDate === targetDate || completedDate === targetDate;
                });
            },

            // 담당자별 업무들
            getTasksByAssignee: (assignee: string): WorkTask[] => {
                const { tasks } = get();
                return tasks.filter(task => task.assignee === assignee);
            },

            // 카테고리별 업무들
            getTasksByCategory: (category: WorkCategory): WorkTask[] => {
                const { tasks } = get();
                return tasks.filter(task => task.category === category);
            },

            // 통계 계산
            getStats: (): WorkStats => {
                const { tasks } = get();
                const now = new Date();
                const startOfWeek = new Date(now);
                startOfWeek.setDate(now.getDate() - now.getDay());
                const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

                // 기본 카운트
                const totalTasks = tasks.length;
                const completedTasks = tasks.filter(t => t.status === 'completed').length;
                const inProgressTasks = tasks.filter(t => t.status === 'in-progress').length;
                const pendingTasks = tasks.filter(t => t.status === 'pending').length;
                const onHoldTasks = tasks.filter(t => t.status === 'on-hold').length;
                const cancelledTasks = tasks.filter(t => t.status === 'cancelled').length;

                // 완료율
                const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

                // 기간별 통계
                const tasksThisWeek = tasks.filter(t => new Date(t.requestDate) >= startOfWeek).length;
                const tasksThisMonth = tasks.filter(t => new Date(t.requestDate) >= startOfMonth).length;
                const completedThisWeek = tasks.filter(t =>
                    t.status === 'completed' &&
                    t.completedDate &&
                    new Date(t.completedDate) >= startOfWeek
                ).length;
                const completedThisMonth = tasks.filter(t =>
                    t.status === 'completed' &&
                    t.completedDate &&
                    new Date(t.completedDate) >= startOfMonth
                ).length;

                // 카테고리별 통계
                const tasksByCategory = tasks.reduce((acc, task) => {
                    acc[task.category] = (acc[task.category] || 0) + 1;
                    return acc;
                }, {} as Record<WorkCategory, number>);

                // 담당자별 통계
                const tasksByAssignee = tasks.reduce((acc, task) => {
                    if (!acc[task.assignee]) {
                        acc[task.assignee] = { total: 0, completed: 0, inProgress: 0 };
                    }
                    acc[task.assignee].total++;
                    if (task.status === 'completed') acc[task.assignee].completed++;
                    if (task.status === 'in-progress') acc[task.assignee].inProgress++;
                    return acc;
                }, {} as Record<string, { total: number; completed: number; inProgress: number }>);

                // 우선순위별 통계
                const tasksByPriority = tasks.reduce((acc, task) => {
                    acc[task.priority] = (acc[task.priority] || 0) + 1;
                    return acc;
                }, {} as Record<WorkPriority, number>);

                // 평균 처리 시간
                const completedTasksWithDates = tasks.filter(t =>
                    t.status === 'completed' && t.completedDate
                );
                const averageCompletionDays = completedTasksWithDates.length > 0
                    ? completedTasksWithDates.reduce((acc, task) => {
                    const start = new Date(task.requestDate);
                    const end = new Date(task.completedDate!);
                    const diffDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
                    return acc + diffDays;
                }, 0) / completedTasksWithDates.length
                    : 0;

                return {
                    totalTasks,
                    completedTasks,
                    inProgressTasks,
                    pendingTasks,
                    onHoldTasks,
                    cancelledTasks,
                    completionRate,
                    tasksThisWeek,
                    tasksThisMonth,
                    completedThisWeek,
                    completedThisMonth,
                    tasksByCategory,
                    tasksByAssignee,
                    tasksByPriority,
                    averageCompletionDays
                };
            },

            // 검색 기능
            searchTasks: (query: string): WorkTask[] => {
                if (!query.trim()) return get().tasks;

                const searchLower = query.toLowerCase();
                return get().tasks.filter(task =>
                    task.title.toLowerCase().includes(searchLower) ||
                    task.description.toLowerCase().includes(searchLower) ||
                    task.assignee.toLowerCase().includes(searchLower) ||
                    (task.detailContent && task.detailContent.toLowerCase().includes(searchLower))
                );
            },

            // 일괄 상태 변경
            bulkUpdateStatus: (taskIds: string[], status: WorkStatus) => {
                set((state) => ({
                    tasks: state.tasks.map(task =>
                        taskIds.includes(task.id)
                            ? {
                                ...task,
                                status,
                                completedDate: status === 'completed' ? createTimestamp() : undefined,
                                progress: status === 'completed' ? 100 : status === 'pending' ? 0 : task.progress,
                                updatedAt: createTimestamp()
                            }
                            : task
                    )
                }));
            },

            // 일괄 삭제
            bulkDelete: (taskIds: string[]) => {
                set((state) => ({
                    tasks: state.tasks.filter(task => !taskIds.includes(task.id)),
                    selectedTask: taskIds.includes(state.selectedTask?.id || '') ? null : state.selectedTask
                }));
            },

            // 데이터 내보내기
            exportTasks: (format: 'json' | 'csv'): string => {
                const { tasks } = get();

                if (format === 'json') {
                    return JSON.stringify(tasks, null, 2);
                } else {
                    // CSV 형태로 변환
                    const headers = ['ID', '제목', '설명', '상태', '진행률', '담당자', '요청일자', '완료일자', '카테고리', '우선순위'];
                    const rows = tasks.map(task => [
                        task.id,
                        task.title,
                        task.description,
                        task.status,
                        task.progress,
                        task.assignee,
                        task.requestDate,
                        task.completedDate || '',
                        task.category,
                        task.priority
                    ]);

                    return [headers, ...rows].map(row => row.join(',')).join('\n');
                }
            },

            // 데이터 가져오기
            importTasks: (data: WorkTask[]) => {
                set((state) => ({
                    tasks: [...data, ...state.tasks]
                }));
            },

            // 모든 업무 삭제
            clearAllTasks: () => {
                set({
                    tasks: [],
                    selectedTask: null,
                    filter: initialFilter
                });
            }
        }),
        {
            name: 'worklog-store', // Redux DevTools에서 표시될 이름
        }
    )
);

export default useWorklogStore;