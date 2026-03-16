import { useMemo, useState } from 'react';
import { initialTodos } from '../data/initialTodos';
import type { Todo } from '../types';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [newTodoText, setNewTodoText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const addTodo = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }

    const newTodo: Todo = {
      id: Date.now(),
      title: trimmed,
      completed: false,
    };

    setTodos((currentTodos) => [newTodo, ...currentTodos]);
    setNewTodoText('');
  };

  const toggleTodo = (id: number, completed: boolean) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed } : todo,
      ),
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((currentTodos) =>
      currentTodos.filter((todo) => todo.id !== id),
    );
  };

  const visibleTodos = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return todos
      .filter((todo) =>
        todo.title.toLowerCase().includes(normalizedQuery),
      )
      .sort((a, b) => Number(a.completed) - Number(b.completed));
  }, [searchQuery, todos]);

  return {
    newTodoText,
    setNewTodoText,
    searchQuery,
    setSearchQuery,
    visibleTodos,
    addTodo,
    toggleTodo,
    deleteTodo,
  };
}
