import { useContext, useState } from 'react';
import { Plus } from 'lucide-react';
import { SetColor } from '../Context/DataContext';
import CustomCalender from './CustomCalender';

export default function SearchBaar() {
  const [inputValue, setInputValue] = useState('');
  const { addTask } = useContext(SetColor);
  const [date, setDate] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (addTask(inputValue,date)){ 
      setDate('');
     setInputValue('')};
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full gap-2 rounded-2xl border border-[#334155] bg-[#1B1E27] p-2  sm:p-2">
      <input
        aria-label="New task"
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
        className="min-w-0 flex-1 rounded-xl bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-[#64748B] focus:ring-2 focus:ring-purple-500/60 sm:text-base"
        type="text"
        placeholder="+ Add a new task..."
        maxLength={200}
      />

    <CustomCalender value={date} onChange={setDate} />

      <button type="submit" className="inline-flex shrink-0 items-center justify-center gap-1 rounded-xl bg-purple-700 px-3 py-2 text-sm font-semibold transition hover:bg-purple-600 active:scale-95 sm:px-3">
        <Plus size={18} /> <span>Add Task</span>
      </button>
    </form>
  );
}
