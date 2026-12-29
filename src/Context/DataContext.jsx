import { createContext, useCallback, useEffect, useMemo, useState } from 'react';

export const SetColor = createContext(null);

function readStoredArray(key) {
  try {
    const value = localStorage.getItem(key);
    if (!value || value === 'undefined') return [];
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function DataContext({ children }) {
  const [colorChange, setColorChange] = useState('all');
  const [tasks, setTasks] = useState(() => readStoredArray('tasks').filter((task) => typeof task === 'string'));
  const [lineCut, setLineCut] = useState(() => readStoredArray('linecut').map(Boolean));

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('linecut', JSON.stringify(lineCut));
  }, [lineCut]);

  const addTask = useCallback((value) => {
    const task = value.trim();
    if (!task) return false;
    setTasks((current) => [...current, task]);
    setLineCut((current) => [...current, false]);
    return true;
  }, []);

  const deleteTask = useCallback((index) => {
    setTasks((current) => current.filter((_, taskIndex) => taskIndex !== index));
    setLineCut((current) => current.filter((_, taskIndex) => taskIndex !== index));
  }, []);

  const toggleTask = useCallback((index) => {
    setLineCut((current) => current.map((completed, taskIndex) => taskIndex === index ? !completed : completed));
  }, []);

  const value = useMemo(() => ({
    colorChange,
    setColorChange,
    tasks,
    lineCut,
    addTask,
    deleteTask,
    toggleTask,
  }), [colorChange, tasks, lineCut, addTask, deleteTask, toggleTask]);

  return <SetColor.Provider value={value}>{children}</SetColor.Provider>;
}
