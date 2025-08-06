import React from 'react';
import {useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {Plus} from 'lucide-react';
import useTodoStore from '../../store/todoStore.ts';

// 폼 데이터 타입 정의
interface TodoFormData {
    todoText: string;
}

// 유효성 검사 스키마
const schema = yup.object({
    todoText: yup
        .string()
        .required('할일을 입력해주세요')
        .min(1, '할일을 입력해주세요')
        .max(100, '100자 이내로 입력해주세요')
        .trim(),
});

const TodoForm: React.FC = () => {
    const addTodo = useTodoStore((state) => state.addTodo);

    const {
        register,
        handleSubmit,
        reset,
        formState: {errors, isSubmitting},
    } = useForm<TodoFormData>({
        resolver: yupResolver(schema),
        defaultValues: {
            todoText: '',
        },
    });

    const onSubmit = async (data: TodoFormData) => {
        try {
            addTodo(data.todoText);
            reset(); // 폼 초기화
        } catch (error) {
            console.error('할일 추가 중 오류:', error);
        }
    };

    return (
        <div className="w-full max-w-md mx-auto">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="relative">
                    <input
                        {...register('todoText')}
                        type="text"
                        placeholder="새로운 할일을 입력하세요..."
                        className={`
              w-full px-4 py-3 pr-12 text-gray-900 bg-white border rounded-lg 
              focus:ring-2 focus:ring-blue-500 focus:border-transparent
              transition-all duration-200 ease-in-out
              placeholder-gray-400 shadow-sm
              ${errors.todoText ? 'border-red-500 ring-2 ring-red-200' : 'border-gray-300'}
            `}
                        disabled={isSubmitting}
                    />

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`
              absolute right-2 top-2 bottom-2 px-3 rounded-md
              transition-all duration-200 ease-in-out
              flex items-center justify-center
              ${isSubmitting
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-blue-500 hover:bg-blue-600 active:bg-blue-700'
                        }
              text-white shadow-sm hover:shadow-md
            `}
                    >
                        {isSubmitting ? (
                            <div
                                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"/>
                        ) : (
                            <Plus size={20}/>
                        )}
                    </button>
                </div>

                {/* 에러 메시지 */}
                {errors.todoText && (
                    <p className="text-red-500 text-sm mt-1 animate-pulse">
                        {errors.todoText.message}
                    </p>
                )}
            </form>
        </div>
    );
};

export default TodoForm;