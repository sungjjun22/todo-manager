import React, { useState, useRef, useEffect } from 'react';
import { Check, X, Edit2, Trash2 } from 'lucide-react';
import type {Todo} from '../../types/todo.ts';
import useTodoStore from '../../store/todoStore.ts';

// Props 타입 정의
interface TodoItemProps {
    todo: Todo;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [editText, setEditText] = useState<string>(todo.text);
    const inputRef = useRef<HTMLInputElement>(null);

    const { toggleTodo, deleteTodo, editTodo } = useTodoStore();

    // 편집 모드 진입 시 input에 포커스
    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
            inputRef.current.select(); // 텍스트 전체 선택
        }
    }, [isEditing]);

    const handleToggle = (): void => {
        toggleTodo(todo.id);
    };

    const handleDelete = (): void => {
        if (window.confirm('이 할일을 삭제하시겠습니까?')) {
            deleteTodo(todo.id);
        }
    };

    const handleEdit = (): void => {
        setIsEditing(true);
        setEditText(todo.text);
    };

    const handleSaveEdit = (): void => {
        const trimmedText = editText.trim();
        if (trimmedText && trimmedText !== todo.text) {
            editTodo(todo.id, trimmedText);
        }
        setIsEditing(false);
        setEditText(todo.text); // 원래 텍스트로 복원 (변경사항이 없을 경우)
    };

    const handleCancelEdit = (): void => {
        setIsEditing(false);
        setEditText(todo.text); // 원래 텍스트로 복원
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
        if (e.key === 'Enter') {
            handleSaveEdit();
        } else if (e.key === 'Escape') {
            handleCancelEdit();
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        setEditText(e.target.value);
    };

    const handleInputBlur = (): void => {
        // blur 이벤트가 저장/취소 버튼 클릭보다 먼저 발생하는 것을 방지하기 위해 지연
        setTimeout(() => {
            if (isEditing) {
                handleSaveEdit();
            }
        }, 100);
    };

    return (
        <div className={`
      group flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm border
      transition-all duration-200 ease-in-out hover:shadow-md hover:border-blue-200
      ${todo.completed ? 'opacity-75 bg-gray-50' : ''}
    `}>
            {/* 완료 체크박스 */}
            <button
                onClick={handleToggle}
                className={`
          flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center
          transition-all duration-200 ease-in-out focus:ring-2 focus:ring-blue-500 focus:ring-offset-1
          ${todo.completed
                    ? 'bg-green-500 border-green-500 text-white shadow-sm'
                    : 'border-gray-300 hover:border-green-400 hover:bg-green-50'
                }
        `}
                title={todo.completed ? '완료 취소' : '완료 처리'}
            >
                {todo.completed && <Check size={12} strokeWidth={3} />}
            </button>

            {/* 할일 텍스트 / 수정 입력창 */}
            <div className="flex-1 min-w-0">
                {isEditing ? (
                    <input
                        ref={inputRef}
                        type="text"
                        value={editText}
                        onChange={handleInputChange}
                        onKeyDown={handleKeyPress}
                        onBlur={handleInputBlur}
                        className="w-full px-2 py-1 text-gray-900 bg-white border border-blue-300 rounded
                     focus:ring-2 focus:ring-blue-500 focus:border-transparent
                     transition-all duration-200"
                        maxLength={100}
                    />
                ) : (
                    <p className={`
            text-gray-900 break-words cursor-pointer
            ${todo.completed ? 'line-through text-gray-500' : ''}
            hover:text-blue-600 transition-colors duration-200
          `}
                       onClick={handleEdit}
                       title="클릭해서 수정"
                    >
                        {todo.text}
                    </p>
                )}
            </div>

            {/* 액션 버튼들 */}
            <div className="flex items-center gap-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                {isEditing ? (
                    <>
                        <button
                            onClick={handleSaveEdit}
                            className="p-1.5 text-green-600 hover:bg-green-50 rounded transition-colors duration-200"
                            title="저장 (Enter)"
                        >
                            <Check size={16} />
                        </button>
                        <button
                            onClick={handleCancelEdit}
                            className="p-1.5 text-gray-600 hover:bg-gray-50 rounded transition-colors duration-200"
                            title="취소 (Esc)"
                        >
                            <X size={16} />
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            onClick={handleEdit}
                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors duration-200"
                            title="수정"
                        >
                            <Edit2 size={16} />
                        </button>
                        <button
                            onClick={handleDelete}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors duration-200"
                            title="삭제"
                        >
                            <Trash2 size={16} />
                        </button>
                    </>
                )}
            </div>

            {/* 생성 시간 (작은 텍스트로 표시) */}
            <div className="text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                {new Date(todo.createdAt).toLocaleDateString('ko-KR', {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                })}
            </div>
        </div>
    );
};

export default TodoItem;