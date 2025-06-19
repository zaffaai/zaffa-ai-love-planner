
import React, { useState } from 'react';
import { CheckSquare, Plus, Calendar, Trash2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import Header from '@/components/Header';
import { useToast } from '@/hooks/use-toast';

interface TodoItem {
  id: number;
  title: string;
  dueDate: string;
  completed: boolean;
}

const TodoList = () => {
  const { toast } = useToast();
  const [todos, setTodos] = useState<TodoItem[]>([
    { id: 1, title: 'Book wedding venue', dueDate: '2024-07-15', completed: true },
    { id: 2, title: 'Choose wedding photographer', dueDate: '2024-07-20', completed: false },
    { id: 3, title: 'Order wedding invitations', dueDate: '2024-08-01', completed: false },
    { id: 4, title: 'Book caterer', dueDate: '2024-08-10', completed: false },
    { id: 5, title: 'Find wedding dress', dueDate: '2024-08-15', completed: false },
  ]);
  
  const [newTodo, setNewTodo] = useState({ title: '', dueDate: '' });
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const addTodo = () => {
    if (newTodo.title.trim() && newTodo.dueDate) {
      const todo: TodoItem = {
        id: Date.now(),
        title: newTodo.title.trim(),
        dueDate: newTodo.dueDate,
        completed: false
      };
      
      setTodos([todo, ...todos]);
      setNewTodo({ title: '', dueDate: '' });
      setIsDialogOpen(false);
      
      toast({
        title: "Task added!",
        description: `"${todo.title}" has been added to your to-do list`,
      });
    }
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id 
        ? { ...todo, completed: !todo.completed }
        : todo
    ));
    
    const todo = todos.find(t => t.id === id);
    if (todo) {
      toast({
        title: todo.completed ? "Task unmarked" : "Task completed! 🎉",
        description: `"${todo.title}" has been ${todo.completed ? 'unmarked' : 'completed'}`,
      });
    }
  };

  const deleteTodo = (id: number) => {
    const todo = todos.find(t => t.id === id);
    setTodos(todos.filter(todo => todo.id !== id));
    
    if (todo) {
      toast({
        title: "Task deleted",
        description: `"${todo.title}" has been removed from your to-do list`,
      });
    }
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const isOverdue = (dueDate: string, completed: boolean) => {
    if (completed) return false;
    const today = new Date();
    const due = new Date(dueDate);
    return due < today;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-50">
      <Header 
        title="Wedding To-Do List" 
        rightElement={
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-rose-500 hover:bg-rose-600 text-white">
                <Plus size={16} className="mr-1" />
                Add
              </Button>
            </DialogTrigger>
            <DialogContent className="mx-4 rounded-xl">
              <DialogHeader>
                <DialogTitle>Add New Task</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Task Title
                  </label>
                  <Input
                    type="text"
                    placeholder="Enter task title"
                    value={newTodo.title}
                    onChange={(e) => setNewTodo({ ...newTodo, title: e.target.value })}
                    className="border-pink-200 focus:border-rose-400 focus:ring-rose-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Due Date
                  </label>
                  <Input
                    type="date"
                    value={newTodo.dueDate}
                    onChange={(e) => setNewTodo({ ...newTodo, dueDate: e.target.value })}
                    className="border-pink-200 focus:border-rose-400 focus:ring-rose-400"
                  />
                </div>
                <Button 
                  onClick={addTodo}
                  disabled={!newTodo.title.trim() || !newTodo.dueDate}
                  className="w-full bg-rose-500 hover:bg-rose-600 text-white"
                >
                  Add Task
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        }
      />
      
      <div className="px-4 py-6 max-w-md mx-auto">
        {/* Progress Card */}
        <div className="wedding-card p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center">
              <CheckSquare className="w-6 h-6 text-rose-500" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Your Progress</h2>
              <p className="text-sm text-gray-600">
                {completedCount} of {totalCount} tasks completed
              </p>
            </div>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
            <div 
              className="bg-gradient-to-r from-rose-500 to-pink-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-600 text-center">
            {totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0}% Complete
          </p>
        </div>

        {/* Todo Items */}
        {todos.length > 0 ? (
          <div className="space-y-3">
            {todos.map((todo) => (
              <div 
                key={todo.id} 
                className={`wedding-card p-4 ${todo.completed ? 'opacity-75 bg-gray-50' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      todo.completed
                        ? 'bg-rose-500 border-rose-500 text-white'
                        : 'border-gray-300 hover:border-rose-400'
                    }`}
                  >
                    {todo.completed && <Check size={14} />}
                  </button>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-medium ${
                      todo.completed 
                        ? 'text-gray-500 line-through' 
                        : 'text-gray-800'
                    }`}>
                      {todo.title}
                    </h3>
                    
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar size={14} className="text-gray-400" />
                      <span className={`text-sm ${
                        isOverdue(todo.dueDate, todo.completed)
                          ? 'text-red-500 font-medium'
                          : 'text-gray-600'
                      }`}>
                        {formatDate(todo.dueDate)}
                        {isOverdue(todo.dueDate, todo.completed) && ' (Overdue)'}
                      </span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="p-2 -mr-2 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckSquare className="w-12 h-12 text-rose-300" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No tasks yet</h3>
            <p className="text-gray-600 mb-6">
              Add your first wedding planning task to get started!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoList;
