import { useState } from 'react';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const TodoList = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (inputValue.trim() !== '') {
      const newTodo: Todo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false
      };
      setTodos(prev => [...prev, newTodo]);
      setInputValue('');
    }
  };

  const removeTodo = (id: number) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id: number) => {
    setTodos(prev => 
      prev.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-gray-200 pb-3">Todo List</h1>
          
          <div className="max-w-2xl mx-auto">
            <div className="flex gap-3 mb-6">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Add a new task..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
              <button 
                onClick={addTodo} 
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium"
              >
                Add Task
              </button>
            </div>
            
            <div className="space-y-3 mb-6">
              {todos.length === 0 ? (
                <p className="text-center text-gray-500 py-8 italic">No tasks yet. Add one above!</p>
              ) : (
                todos.map(todo => (
                  <div key={todo.id} className={`flex items-center gap-3 p-3 border rounded-md ${todo.completed ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-300'}`}>
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                      className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <span className={`flex-1 ${todo.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                      {todo.text}
                    </span>
                    <button 
                      onClick={() => removeTodo(todo.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>
            
            <div className="text-center p-4 bg-gray-100 rounded-md">
              <p className="text-gray-700 font-medium">
                Total: {todos.length} | Completed: {todos.filter(t => t.completed).length}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoList;
