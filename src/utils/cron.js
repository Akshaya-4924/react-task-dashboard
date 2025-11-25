// Simulated cron: every 20 minutes check pending tasks and "send" mock emails (console.log)
// For demo/testing we expose a startCron function that uses setInterval.
export function startCron(getTasks) {
  // 20 minutes = 20*60*1000 ms. For faster demo, use 20*1000 (20s).
  const INTERVAL = 20 * 60 * 1000
  // Use demo interval shorter if env variable present
  const demoInterval = Number(import.meta.env.VITE_DEMO_CRON_MS) || null
  const ms = demoInterval || INTERVAL
  const id = setInterval(() => {
    const tasks = getTasks()
    const pending = tasks.filter(t => !t.completed)
    if (pending.length) {
      // Mock send: group and log
      console.log('[CRON] Pending tasks reminder:', pending.length, 'items')
      pending.slice(0,5).forEach(t => {
        console.log(`MOCK EMAIL -> To: user@example.com | Subject: Reminder: ${t.title} | Due: ${t.dueDate}`)
      })
    }
  }, ms)
  return () => clearInterval(id)
}