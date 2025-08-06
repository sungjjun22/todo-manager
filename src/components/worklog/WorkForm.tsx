import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import useWorklogStore from '../../store/worklogStore';
import type { WorkCategory, WorkPriority, CreateWorkTaskInput } from '../../types/worklog';
import { WORK_CATEGORY_LABELS, WORK_PRIORITY_LABELS } from '../../types/worklog';

interface WorkFormProps {
    onClose?: () => void;
}

const WorkForm: React.FC<WorkFormProps> = ({ onClose }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [assignee, setAssignee] = useState('');
    const [category, setCategory] = useState<WorkCategory>('development');
    const [priority, setPriority] = useState<WorkPriority>('medium');
    const [dueDate, setDueDate] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { addTask } = useWorklogStore();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!title.trim() || !description.trim() || !assignee.trim()) {
            alert('필수 항목을 모두 입력해주세요.');
            return;
        }

        setIsSubmitting(true);

        try {
            const taskInput: CreateWorkTaskInput = {
                title: title.trim(),
                description: description.trim(),
                detailContent: '',
                requestDate: new Date().toISOString(),
                dueDate: dueDate ? new Date(dueDate).toISOString() : undefined,
                assignee: assignee.trim(),
                requester: '',
                category,
                priority,
                status: 'pending',
                progress: 0,
                tags: [],
                path: '',
                notes: '',
                createdBy: assignee.trim(),
            };

            addTask(taskInput);

            // 폼 초기화
            setTitle('');
            setDescription('');
            setAssignee('');
            setCategory('development');
            setPriority('medium');
            setDueDate('');

            // 폼 닫기
            onClose?.();
        } catch (error) {
            console.error('업무 등록 중 오류:', error);
            alert('업무 등록 중 오류가 발생했습니다.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">새 업무 등록</h3>
                {onClose && (
                    <button
                        onClick={onClose}
                        className="p-1 text-gray-400 hover:text-gray-600 rounded"
                    >
                        <X size={20} />
                    </button>
                )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* 업무 제목 */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        업무 제목 *
                    </label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="업무 제목을 입력하세요"
                        required
                        disabled={isSubmitting}
                    />
                </div>

                {/* 업무 설명 */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        업무 설명 *
                    </label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="업무에 대한 상세한 설명을 입력하세요"
                        required
                        disabled={isSubmitting}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* 담당자 */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            담당자 *
                        </label>
                        <input
                            type="text"
                            value={assignee}
                            onChange={(e) => setAssignee(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="담당자명을 입력하세요"
                            required
                            disabled={isSubmitting}
                        />
                    </div>

                    {/* 예정일자 */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            예정일자
                        </label>
                        <input
                            type="date"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            disabled={isSubmitting}
                        />
                    </div>

                    {/* 카테고리 */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            카테고리 *
                        </label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value as WorkCategory)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            required
                            disabled={isSubmitting}
                        >
                            {Object.entries(WORK_CATEGORY_LABELS).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* 우선순위 */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            우선순위 *
                        </label>
                        <select
                            value={priority}
                            onChange={(e) => setPriority(e.target.value as WorkPriority)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            required
                            disabled={isSubmitting}
                        >
                            {Object.entries(WORK_PRIORITY_LABELS).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* 버튼 */}
                <div className="flex justify-end gap-3 pt-4">
                    {onClose && (
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors duration-200"
                            disabled={isSubmitting}
                        >
                            취소
                        </button>
                    )}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`
              flex items-center gap-2 px-6 py-2 text-white rounded-md transition-colors duration-200
              ${isSubmitting
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-purple-600 hover:bg-purple-700'
                        }
            `}
                    >
                        {isSubmitting ? (
                            <>
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                등록 중...
                            </>
                        ) : (
                            <>
                                <Plus size={16} />
                                등록
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default WorkForm;