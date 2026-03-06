"use client"
import { useState, useEffect } from "react"
import TodoList from "./components/TodoList"
import TodoForm from "./components/TodoForm"

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

export default function TodoPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [error, setError] = useState<string>('');

 
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
        if (!res.ok) throw new Error('Failed to fetch todos');
        const data = await res.json();
        setTodos(data);
        setError('');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong');
        console.error('Fetch error:', err);
      }
    };
    fetchTodos();
  }, []);

 
  const addTodo = (title: string) => {
    const newTodo: Todo = { id: Date.now() + Math.random(), title, completed: false };
    setTodos([newTodo, ...todos]);
  };

  return (
    <div className="p-8 max-w-md mx-auto bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-blue-600">My Todo List (API)</h1>
      {error && <div className="text-red-500 mb-4 p-2 bg-red-100 rounded">{error}</div>}
    
      <TodoForm onAdd={addTodo} /> 
      <hr className="my-6" />
    
      <TodoList todos={todos} />
      {todos.length === 0 && <p className="text-gray-400 mt-4 text-center">ไม่มีรายการ Todo</p>}
    </div>
  );
}