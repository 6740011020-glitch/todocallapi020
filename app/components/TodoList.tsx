interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

interface TodoListProps {
  todos: Todo[];
}

export default function TodoList({ todos }: TodoListProps) {
  return (
    <ul className="space-y-2">
      
      {todos.map((item) => (
        <li key={item.id} className="p-3 border rounded shadow-sm flex justify-between bg-white text-black">
          <span>{item.title}</span>
          <span className={item.completed ? "text-green-500" : "text-gray-400"}>
            {item.completed ? "✓" : "○"}
          </span>
        </li>
      ))}
    </ul>
  );
}