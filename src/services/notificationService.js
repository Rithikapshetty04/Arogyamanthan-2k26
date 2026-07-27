export function requestNotificationPermission() {
  if (!('Notification' in window)) return Promise.resolve('denied')
  return Notification.requestPermission()
}

export function showNotification(title, body) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return
  new Notification(title, { body })
}
