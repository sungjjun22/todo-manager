import { create } from 'zustand';
import type {Todo, FilterType, TodoStats} from '../types/todo';

// TodoStore 인터페이스 정의
interface TodoStore {
    // 상태
    todos: Todo[];          // Todo 배열
    filter: FilterType;     // 유니온 타입

    // 함수 시그니처 타입
    addTodo: (text: string) => void;      // 매개변수: string, 반환: void
    toggleTodo: (id: number) => void;     // 매개변수: number, 반환: void
    deleteTodo: (id: number) => void;
    editTodo: (id: number, newText: string) => void; // 매개변수: 2개, 반환: void
    setFilter: (filter: FilterType) => void;
    clearCompleted: () => void;

    // 계산된 값들
    getFilteredTodos: () => Todo[];  // 매개변수: 없음, 반환: Todo[]
    getTodoStats: () => TodoStats;   // 매개변수: 없음, 반환: TodoStats
}

// 🎯 이 타입 정의가 주는 이점들
// 1. 자동완성: IDE가 메서드와 속성을 정확히 제안
// 2. 타입 체크: 잘못된 매개변수 타입 사용 시 컴파일 에러
// 3. 리팩토링 안전성: 메서드명 변경 시 모든 사용처 자동 추적
// 4. 문서화 효과: 타입만 보고도 API 사용법 이해 가능

// Zustand 스토어 생성
const useTodoStore = create<TodoStore>((set, get) => ({
    // 초기 상태
    todos: [],
    filter: 'all',

    // 할일 추가
    addTodo: (text: string) => {
        const trimmedText = text.trim();
        if (!trimmedText) return; // 빈 텍스트 방지

        const newTodo: Todo = {
            id: Date.now(), // 간단한 ID 생성 (실제 프로젝트에서는 uuid 등 사용)
            text: trimmedText,
            completed: false,
            createdAt: new Date().toISOString(),
        };

        set((state) => ({
            todos: [newTodo, ...state.todos] // 최신 할일을 맨 위에  1. 이전 상태 받기 → 2. 새 상태 반환
        }));
    },

    // 할일 완료/미완료 토글
    toggleTodo: (id: number) => {
        set((state) => ({
            todos: state.todos.map((todo) =>
                todo.id === id
                    ? { ...todo, completed: !todo.completed }
                    : todo
            )
        }));
    },

    // 할일 삭제
    deleteTodo: (id: number) => {
        set((state) => ({
            todos: state.todos.filter((todo) => todo.id !== id)
        }));
    },

    // 할일 수정
    editTodo: (id: number, newText: string) => {
        const trimmedText = newText.trim();
        if (!trimmedText) return; // 빈 텍스트 방지

        set((state) => ({
            todos: state.todos.map((todo) =>
                todo.id === id
                    ? { ...todo, text: trimmedText }
                    : todo
            )
        }));
    },

    // 필터 변경
    setFilter: (filter: FilterType) => {
        set({ filter });
    },

    // 완료된 할일 모두 삭제
    clearCompleted: () => {
        set((state) => ({
            todos: state.todos.filter((todo) => !todo.completed)
        }));
    },

    // 필터링된 할일 목록 반환
    getFilteredTodos: (): Todo[] => {
        const { todos, filter } = get();

        switch (filter) {
            case 'active':
                return todos.filter((todo) => !todo.completed);
            case 'completed':
                return todos.filter((todo) => todo.completed);
            default:
                return todos;
        }
    },

    // 통계 정보 반환
    getTodoStats: (): TodoStats => {
        const { todos } = get();

        return {
            total: todos.length,
            active: todos.filter((todo) => !todo.completed).length,
            completed: todos.filter((todo) => todo.completed).length,
        };
    },
}));

export default useTodoStore;