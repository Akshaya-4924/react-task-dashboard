// simple wrapper around sessionStorage for login and localStorage for tasks
export const session = {
  set: (k, v) => sessionStorage.setItem(k, JSON.stringify(v)),
  get: (k) => JSON.parse(sessionStorage.getItem(k)),
  remove: (k) => sessionStorage.removeItem(k),
}

const TASK_KEY = 'nelo_tasks_v1'
export const taskStorage = {
  get: () => JSON.parse(localStorage.getItem(TASK_KEY) || '[]'),
  set: (tasks) => localStorage.setItem(TASK_KEY, JSON.stringify(tasks)),
}