export async function getPendingQueue() {
  const stored = localStorage.getItem('mediverse-pending-queue')
  return stored ? JSON.parse(stored) : []
}

export async function savePendingQueue(queue) {
  localStorage.setItem('mediverse-pending-queue', JSON.stringify(queue))
}

export async function addToQueue(item) {
  const queue = await getPendingQueue()
  queue.push(item)
  await savePendingQueue(queue)
}
