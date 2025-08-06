import React from 'react';
import { ClipboardList } from 'lucide-react';
import TodoItem from './TodoItem.tsx';
import useTodoStore from '../../store/todoStore.ts';

const TodoList: React.FC = () => {
    const { filter, getFilteredTodos } = useTodoStore();
    const filteredTodos = getFilteredTodos();

    // 빈 상태 메시지 생성
    const getEmptyMessage = (): { title: string; subtitle: string } => {
        switch (filter) {
            case 'active':
                return {
                    title: '진행중인 할일이 없습니다',
                    subtitle: '새로운 할일을 추가하거나\n완료된 할일의 체크를 해제해보세요'
                };
            case 'completed':
                return {
                    title: '완료된 할일이 없습니다',
                    subtitle: '할일을 완료하면\n여기에 표시됩니다'
                };
            default:
                return {
                    title: '아직 할일이 없습니다',
                    subtitle: '새로운 할일을 추가해서\n효율적인 하루를 만들어보세요!'
                };
        }
    };

    // 빈 상태 컴포넌트
    if (filteredTodos.length === 0) {
        const emptyMessage = getEmptyMessage();

        return (
            <div className="w-full max-w-md mx-auto">
                <div className="flex flex-col items-center justify-center py-16 text-gray-500">
                    <div className="mb-6 p-4 bg-gray-100 rounded-full">
                        <ClipboardList size={48} className="text-gray-300" />
                    </div>
                    <h3 className="text-lg font-medium mb-2 text-gray-700">
                        {emptyMessage.title}
                    </h3>
                    <p className="text-center text-sm leading-relaxed whitespace-pre-line">
                        {emptyMessage.subtitle}
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-md mx-auto">
            {/* 할일 목록 */}
            <div className="space-y-2">
                {filteredTodos.map((todo) => (
                    <div key={todo.id}>
                        <TodoItem todo={todo} />
                    </div>
                ))}
            </div>

            {/* 하단 정보 */}
            <div className="mt-6 text-center">
                <p className="text-xs text-gray-400">
                    {filteredTodos.length}개의 항목이 표시됨
                </p>

                {/* 필터별 추가 정보 */}
                {filter === 'completed' && filteredTodos.length > 0 && (
                    <p className="text-xs text-green-600 mt-1">
                        🎉 모든 할일을 완료했습니다!
                    </p>
                )}

                {filter === 'active' && filteredTodos.length > 5 && (
                    <p className="text-xs text-orange-600 mt-1">
                        💪 할일이 많네요. 하나씩 차근차근 완료해보세요!
                    </p>
                )}
            </div>
        </div>
    );
};

export default TodoList;