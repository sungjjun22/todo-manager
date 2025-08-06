import React, { useState } from 'react';
import { Plus } from 'lucide-react';

// 공통 컴포넌트
import ModeSelector from './components/common/ModeSelector';

// 기존 Todo 컴포넌트들 (개인 할일용)
import TodoForm from './components/todos/TodoForm';
import TodoFilter from './components/todos/TodoFilter';
import TodoList from './components/todos/TodoList';

// 새로운 WorkLog 컴포넌트들 (업무 관리용)
import WorkForm from './components/worklog/WorkForm';
import WorkList from './components/worklog/WorkList';

// 스토어들
import useTodoStore from './store/todoStore';
import useWorklogStore from './store/worklogStore';

type AppMode = 'personal' | 'work';

const App: React.FC = () => {
    const [currentMode, setCurrentMode] = useState<AppMode>('personal');
    const [showPersonalForm, setShowPersonalForm] = useState(false);
    const [showWorkForm, setShowWorkForm] = useState(false);

    // 기존 Todo 스토어에서 통계 가져오기
    const { getTodoStats } = useTodoStore();
    const personalStats = getTodoStats();

    // WorkLog 스토어에서 통계 가져오기
    const { getStats } = useWorklogStore();
    const workStats = getStats();

    const handleModeChange = (mode: AppMode) => {
        setCurrentMode(mode);
        // 모드 변경 시 폼 닫기
        setShowPersonalForm(false);
        setShowWorkForm(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            {/* 모드 선택 헤더 */}
            <ModeSelector
                currentMode={currentMode}
                onModeChange={handleModeChange}
                personalCount={personalStats.total}
                workCount={workStats.totalTasks}
            />

            {/* 메인 컨텐츠 */}
            <main className="max-w-4xl mx-auto px-4 py-8">
                {currentMode === 'personal' ? (
                    /* 개인 할일 모드 (기존 기능 그대로 사용) */
                    <>
                        {/* 헤더 */}
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h2 className="text-xl font-semibold text-gray-800">개인 할일</h2>
                                <p className="text-sm text-gray-600">간단한 할일을 빠르게 관리하세요</p>
                            </div>
                            <button
                                onClick={() => setShowPersonalForm(!showPersonalForm)}
                                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                            >
                                <Plus size={20} />
                                할일 추가
                            </button>
                        </div>

                        {/* 기존 Todo 컴포넌트들 사용 */}
                        {showPersonalForm && (
                            <div className="mb-6">
                                <TodoForm />
                            </div>
                        )}

                        <div className="mb-6">
                            <TodoFilter />
                        </div>

                        <TodoList />
                    </>
                ) : (
                    /* 업무 관리 모드 (새로운 WorkLog 컴포넌트들 사용) */
                    <>
                        {/* 헤더 */}
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h2 className="text-xl font-semibold text-gray-800">업무 관리</h2>
                                <p className="text-sm text-gray-600">상세한 업무 정보를 체계적으로 관리하세요</p>
                            </div>
                            <button
                                onClick={() => setShowWorkForm(!showWorkForm)}
                                className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200"
                            >
                                <Plus size={20} />
                                업무 등록
                            </button>
                        </div>

                        {/* WorkLog 컴포넌트들 사용 */}
                        {showWorkForm && (
                            <WorkForm onClose={() => setShowWorkForm(false)} />
                        )}

                        <WorkList />
                    </>
                )}
            </main>

            {/* 푸터 */}
            <footer className="mt-16 py-6 border-t border-gray-200 bg-white">
                <div className="max-w-4xl mx-auto px-4 text-center text-sm text-gray-500">
                    <p>
                        Todo Manager - 개인 할일부터 업무 관리까지 하나의 앱에서
                    </p>
                    <p className="mt-1">
                        React + TypeScript + Zustand + Tailwind CSS
                    </p>
                    <p className="mt-1 text-xs">
                        💡 탭을 클릭해서 개인 할일과 업무 관리를 전환하세요
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default App;