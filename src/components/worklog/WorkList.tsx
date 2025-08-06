import React from 'react';
import { ClipboardList, Play, Check, Pause, Trash2, Calendar, User } from 'lucide-react';
import useWorklogStore from '../../store/worklogStore';
import {
    WORK_STATUS_LABELS,
    WORK_PRIORITY_LABELS,
    WORK_CATEGORY_LABELS,
    WORK_STATUS_COLORS,
    WORK_PRIORITY_COLORS
} from '../../types/worklog';
import type { WorkStatus } from '../../types/worklog';

const WorkList: React.FC = () => {
    const {
        getFilteredTasks,
        changeTaskStatus,
        deleteTask,
        getStats
    } = useWorklogStore();

    const tasks = getFilteredTasks();
    const stats = getStats();

    if (tasks.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
                <div className="text-center">
                    <ClipboardList size={48} className="mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                        등록된 업무가 없습니다
                    </h3>
                    <p className="text-gray-600">
                        새 업무를 등록해서 업무 관리를 시작해보세요
                    </p>
                </div>
            </div>
        );
    }

    const handleStatusChange = (taskId: string, newStatus: WorkStatus) => {
        if (window.confirm(`업무 상태를 "${WORK_STATUS_LABELS[newStatus]}"로 변경하시겠습니까?`)) {
            changeTaskStatus(taskId, newStatus);
        }
    };

    const handleDelete = (taskId: string, taskTitle: string) => {
        if (window.confirm(`"${taskTitle}" 업무를 삭제하시겠습니까?`)) {
            deleteTask(taskId);
        }
    };

    return (
        <div className="space-y-4">
            {/* 통계 요약 */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                    <div>
                        <p className="text-2xl font-bold text-gray-900">{stats.totalTasks}</p>
                        <p className="text-sm text-gray-600">전체</p>
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-gray-600">{stats.pendingTasks}</p>
                        <p className="text-sm text-gray-600">대기</p>
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-blue-600">{stats.inProgressTasks}</p>
                        <p className="text-sm text-gray-600">진행중</p>
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-green-600">{stats.completedTasks}</p>
                        <p className="text-sm text-gray-600">완료</p>
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-purple-600">{stats.completionRate.toFixed(1)}%</p>
                        <p className="text-sm text-gray-600">완료율</p>
                    </div>
                </div>
            </div>

            {/* 업무 목록 */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-800">
                        업무 목록 ({tasks.length}개)
                    </h3>
                </div>

                <div className="divide-y divide-gray-200">
                    {tasks.map((task) => (
                        <div key={task.id} className="p-6 hover:bg-gray-50 transition-colors duration-200">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    {/* 제목과 상태 */}
                                    <div className="flex items-start gap-3 mb-3">
                                        <div className="flex-1">
                                            <h4 className="font-medium text-gray-900 mb-2">{task.title}</h4>
                                            <p className="text-gray-600 text-sm mb-3">{task.description}</p>
                                        </div>

                                        <div className="flex flex-col gap-2">
                      <span className={`
                        inline-flex items-center px-2 py-1 rounded-full text-xs font-medium
                        ${WORK_STATUS_COLORS[task.status]}
                      `}>
                        {WORK_STATUS_LABELS[task.status]}
                      </span>

                                            <span className={`
                        inline-flex items-center px-2 py-1 rounded-full text-xs font-medium
                        ${WORK_PRIORITY_COLORS[task.priority]}
                      `}>
                        {WORK_PRIORITY_LABELS[task.priority]}
                      </span>
                                        </div>
                                    </div>

                                    {/* 상세 정보 */}
                                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <User size={14} />
                        {task.assignee}
                    </span>
                                        <span className="flex items-center gap-1">
                      <Calendar size={14} />
                                            {new Date(task.requestDate).toLocaleDateString('ko-KR')}
                    </span>
                                        <span>
                      {WORK_CATEGORY_LABELS[task.category]}
                    </span>
                                    </div>

                                    {/* 진행률 바 */}
                                    <div className="mb-4">
                                        <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                                            <span>진행률</span>
                                            <span>{task.progress}%</span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div
                                                className={`h-2 rounded-full transition-all duration-300 ${
                                                    task.progress === 100 ? 'bg-green-500' :
                                                        task.progress >= 50 ? 'bg-blue-500' : 'bg-orange-500'
                                                }`}
                                                style={{ width: `${task.progress}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* 액션 버튼들 */}
                            <div className="flex items-center gap-2 mt-4">
                                {task.status === 'pending' && (
                                    <button
                                        onClick={() => handleStatusChange(task.id, 'in-progress')}
                                        className="flex items-center gap-1 px-3 py-1 text-sm text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors duration-200"
                                    >
                                        <Play size={14} />
                                        시작
                                    </button>
                                )}

                                {task.status === 'in-progress' && (
                                    <>
                                        <button
                                            onClick={() => handleStatusChange(task.id, 'completed')}
                                            className="flex items-center gap-1 px-3 py-1 text-sm text-green-600 bg-green-50 rounded-md hover:bg-green-100 transition-colors duration-200"
                                        >
                                            <Check size={14} />
                                            완료
                                        </button>
                                        <button
                                            onClick={() => handleStatusChange(task.id, 'on-hold')}
                                            className="flex items-center gap-1 px-3 py-1 text-sm text-yellow-600 bg-yellow-50 rounded-md hover:bg-yellow-100 transition-colors duration-200"
                                        >
                                            <Pause size={14} />
                                            보류
                                        </button>
                                    </>
                                )}

                                {task.status === 'on-hold' && (
                                    <button
                                        onClick={() => handleStatusChange(task.id, 'in-progress')}
                                        className="flex items-center gap-1 px-3 py-1 text-sm text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors duration-200"
                                    >
                                        <Play size={14} />
                                        재시작
                                    </button>
                                )}

                                {task.status === 'completed' && (
                                    <button
                                        onClick={() => handleStatusChange(task.id, 'in-progress')}
                                        className="flex items-center gap-1 px-3 py-1 text-sm text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors duration-200"
                                    >
                                        <Play size={14} />
                                        재진행
                                    </button>
                                )}

                                <button
                                    onClick={() => handleDelete(task.id, task.title)}
                                    className="flex items-center gap-1 px-3 py-1 text-sm text-red-600 bg-red-50 rounded-md hover:bg-red-100 transition-colors duration-200 ml-auto"
                                >
                                    <Trash2 size={14} />
                                    삭제
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default WorkList;