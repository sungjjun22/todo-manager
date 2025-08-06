import React from 'react';
import {Briefcase, CheckSquare, User} from 'lucide-react';

type AppMode = 'personal' | 'work';

interface ModeSelectorProps {
    currentMode: AppMode;
    onModeChange: (mode: AppMode) => void;
    personalCount?: number;
    workCount?: number;
}

const ModeSelector: React.FC<ModeSelectorProps> = ({
                                                       currentMode,
                                                       onModeChange,
                                                       personalCount = 0,
                                                       workCount = 0
                                                   }) => {
    const modes = [
        {
            key: 'personal' as AppMode,
            label: '개인 할일',
            icon: User,
            description: '간단한 개인 할일 관리',
            count: personalCount,
            color: 'blue'
        },
        {
            key: 'work' as AppMode,
            label: '업무 관리',
            icon: Briefcase,
            description: '상세한 업무 추적 및 관리',
            count: workCount,
            color: 'purple'
        }
    ];

    return (
        <div className="bg-white border-b border-gray-200 shadow-sm">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between py-4">
                    {/* 로고 및 제목 */}
                    <div className="flex items-center gap-3">
                        <CheckSquare size={32} className="text-blue-600"/>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                Todo Manager
                            </h1>
                            <p className="text-sm text-gray-600">
                                개인 할일부터 업무 관리까지
                            </p>
                        </div>
                    </div>

                    {/* 전체 통계 요약 */}
                    <div className="hidden md:flex items-center gap-6 text-sm text-gray-600">
                        <div className="text-center">
                            <p className="font-semibold text-gray-900">{personalCount + workCount}</p>
                            <p>전체 항목</p>
                        </div>
                    </div>
                </div>

                {/* 모드 선택 탭 */}
                <div className="flex">
                    {modes.map((mode) => {
                        const Icon = mode.icon;
                        const isActive = currentMode === mode.key;

                        return (
                            <button
                                key={mode.key}
                                onClick={() => onModeChange(mode.key)}
                                className={`
                  flex items-center gap-3 px-6 py-4 border-b-2 transition-all duration-200
                  ${isActive
                                    ? mode.color === 'blue'
                                        ? 'border-blue-500 text-blue-600 bg-blue-50'
                                        : 'border-purple-500 text-purple-600 bg-purple-50'
                                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                                }
                `}
                            >
                                <Icon size={20} className={
                                    isActive
                                        ? mode.color === 'blue' ? 'text-blue-600' : 'text-purple-600'
                                        : 'text-gray-400'
                                }/>

                                <div className="text-left">
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium">{mode.label}</span>
                                        {mode.count > 0 && (
                                            <span className={`
                        inline-flex items-center px-2 py-1 rounded-full text-xs font-medium
                        ${isActive
                                                ? mode.color === 'blue'
                                                    ? 'bg-blue-100 text-blue-800'
                                                    : 'bg-purple-100 text-purple-800'
                                                : 'bg-gray-100 text-gray-600'
                                            }
                      `}>
                        {mode.count}
                      </span>
                                        )}
                                    </div>
                                    <p className="text-xs text-gray-500 mt-1">
                                        {mode.description}
                                    </p>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default ModeSelector;