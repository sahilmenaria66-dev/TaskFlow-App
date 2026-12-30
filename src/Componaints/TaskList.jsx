import { useContext } from 'react';
import { Trash2 } from 'lucide-react';
import { SetColor } from '../Context/DataContext';

export default function TaskList({ filter = 'all' }) {

  const formatDate = (date) => {
  if (!date) return '';

  const [first, second, third] = date.split('-');

  // Already DD-MM-YYYY
  if (first.length === 2) {
    return date;
  }

  // Convert YYYY-MM-DD to DD-MM-YYYY
  return `${third}-${second}-${first}`;
};

  const { tasks, lineCut, deleteTask, toggleTask , taksDates , } = useContext(SetColor);
  const visibleTasks = tasks
    .map((task, index) => ({ task, index, date:taksDates [index], completed: Boolean(lineCut[index]) }))
    .filter(({ completed }) => filter === 'all' || (filter === 'completed' ? completed : !completed));
   
  return (
    
    <div className="mt-0  min-h-60 w-full rounded-2xl border border-[#273244] bg-[#1B1E27]  p-3 sm:p-5">
      {visibleTasks.length === 0 ? (
        <div className="flex min-h-32 items-center justify-center px-4 text-center text-sm text-[#8491A5]">
          {filter === 'completed' ? 'No completed tasks yet.' : filter === 'pending' ? 'You have no pending tasks.' : 'No tasks yet. Add your first task above.'}
        </div>
      ) : (
        <ul className="flex flex-col gap-2.5">
          {visibleTasks.map(({ task, index, completed,date }) => (
            <li key={index} className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-[#334155] bg-[#171B24] px-3 py-2 sm:px-4">
              <input
                type="checkbox"
                checked={completed}
                onChange={() => toggleTask(index)}
                aria-label={`${completed ? 'Mark as pending' : 'Mark as completed'}: ${task}`}
                className="h-4 w-4 shrink-0 cursor-pointer accent-purple-600"
              />
              <span className={`min-w-0 flex-1 break-words text-sm font-medium sm:text-base ${completed ? 'text-[#7C8798] line-through' : 'text-white'}`}>
                {task}
              </span>

             <span className="shrink-0 text-xs text-[#94A3B8]">
              {formatDate(date)}
              </span>              
 
              <button
                type="button"
                onClick={() => deleteTask(index)}
                aria-label={`Delete task: ${task}`}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#F87171] transition hover:bg-red-500/10 hover:text-red-400 active:scale-95"
              >
                <Trash2 size={18} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
