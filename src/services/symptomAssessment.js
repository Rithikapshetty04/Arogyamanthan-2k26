export function assessSymptoms(symptoms) {
  const count = symptoms.length
  if (count > 3) return 'High priority guidance recommended'
  if (count > 1) return 'Monitor symptoms and rest comfortably'
  return 'Mild symptoms; stay hydrated and observe'
}
