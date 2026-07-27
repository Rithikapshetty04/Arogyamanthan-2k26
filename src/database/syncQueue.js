export function enqueueSync(task) {
  const queue = JSON.parse(localStorage.getItem('mediverse-sync-queue') || '[]')
  queue.push(task)
  localStorage.setItem('mediverse-sync-queue', JSON.stringify(queue))
}
