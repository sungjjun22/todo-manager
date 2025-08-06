import React from 'react';
import {CheckCircle, Circle, List, Trash2} from 'lucide-react';
import type {FilterType} from '../../types/todo.ts';
import useTodoStore from '../../store/todoStore.ts';

const TodoFilter: React.FC = () => {
    const {filter, setFilter, clearCompleted, getTodoStats} = useTodoStore();
    const stats = getTodoStats();

    // 필터 옵션 정의
    const filterOptions: Array<{
        key: FilterType;
        label: string;
        count: number;
        icon: React.ReactElement;
    }> = [
        {
            key: 'all',
            label: '전체',
            count: stats.total,
            icon: <List size={16}/>
        },
        {
            key: 'active',
            label: '진행중',
            count: stats.active,
            icon: <Circle size={16}/>
        },
        {
            key: 'completed',
            label: '완료',
            count: stats.completed,
            icon: <CheckCircle size={16}/>
        },
    ];

    const handleFilterChange = (selectedFilter: FilterType): void => {
        setFilter(selectedFilter);
    };

    const handleClearCompleted = (): void => {
        if (stats.completed > 0) {
            if (window.confirm(`완료된 ${stats.completed}개의 할일을 모두 삭제하시겠습니까?`)) {
                clearCompleted();
            }
        }
    };

    return (
        <div className="w-full max-w-md mx-auto">
            {/* 통계 정보 */}
            <div className="mb-4 text-center">
                <div
                    className="inline-flex items-center gap-4 text-sm text-gray-600 bg-white px-4 py-2 rounded-full shadow-sm">
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            전체 {stats.total}개
          </span>
                    <span className="flex items-center gap-1">
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            진행중 {stats.active}개
          </span>
                    <span className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            완료 {stats.completed}개
          </span>
                </div>
            </div>

            {/* 필터 및 액션 버튼들 */}
            <div className="flex items-center justify-between bg-white rounded-lg shadow-sm border p-1">
                {/* 필터 버튼들 */}
                <div className="flex rounded-md overflow-hidden">
                    {filterOptions.map((option) => (
                        <button
                            key={option.key}
                            onClick={() => handleFilterChange(option.key)}
                            className={`
                flex items-center gap-2 px-3 py-2 text-sm font-medium 
                transition-all duration-200 ease-in-out
                ${filter === option.key
                                ? 'bg-blue-500 text-white shadow-sm scale-105'
                                : 'text-gray-700 hover:bg-gray-50 hover:text-blue-600'
                            }
              `}
                            title={`${option.label} 할일 보기`}
                        >
              <span className={filter === option.key ? 'text-white' : 'text-gray-400'}>
                {option.icon}
              </span>
                            <span>{option.label}</span>
                            {option.count > 0 && (
                                <span className={`
                  ml-1 px-2 py-0.5 rounded-full text-xs font-bold
                  ${filter === option.key
                                    ? 'bg-blue-400 text-white'
                                    : 'bg-gray-200 text-gray-600'
                                }
                `}>
                  {option.count}
                </span>
                            )}
                        </button>
                    ))}
                </div>

                {/* 완료된 항목 삭제 버튼 */}
                {stats.completed > 0 && (
                    <button
                        onClick={handleClearCompleted}
                        className="
              flex items-center gap-2 px-3 py-2 text-sm text-red-600
              hover:bg-red-50 rounded-md transition-all duration-200
              hover:scale-105 focus:ring-2 focus:ring-red-500 focus:ring-offset-1
            "
                        title={`완료된 ${stats.completed}개 항목 삭제`}
                    >
                        <Trash2 size={16}/>
                        <span className="hidden sm:inline">완료된 항목 삭제</span>
                        <span className="sm:hidden">{stats.completed}</span>
                    </button>
                )}
            </div>

            {/* 현재 필터 상태 표시 */}
            <div className="mt-3 text-center">
                <p className="text-xs text-gray-500">
                    {filter === 'all' && '모든 할일을 보고 있습니다'}
                    {filter === 'active' && '진행중인 할일만 보고 있습니다'}
                    {filter === 'completed' && '완료된 할일만 보고 있습니다'}
                    {stats.total === 0 && ' · 할일을 추가해보세요!'}
                </p>
            </div>

            {/* 빠른 액션 (완료된 항목이 많을 때만 표시) */}
            {stats.completed >= 3 && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-green-700">
                            🎉 {stats.completed}개의 할일을 완료했어요!
                        </p>
                        <button
                            onClick={handleClearCompleted}
                            className="text-sm text-green-600 hover:text-green-800 font-medium"
                        >
                            정리하기
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TodoFilter;