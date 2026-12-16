// Task logic, kept separate from the page so it can be tested.
export function addTask(tasks, text) {
  const title = text.trim();
  if (!title) return tasks;
  return [...tasks, { id: Date.now() + Math.random(), title, done: false }];
}
export const toggleTask = (tasks, id) =>
  tasks.map(t => (t.id === id ? { ...t, done: !t.done } : t));
export const removeTask = (tasks, id) => tasks.filter(t => t.id !== id);
export const percentDone = tasks =>
  tasks.length ? Math.round((tasks.filter(t => t.done).length / tasks.length) * 100) : 0;
