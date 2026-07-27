export function generateRecommendation(risk) {
  if (risk === 'High') return 'Seek urgent medical care or emergency support.'
  if (risk === 'Moderate') return 'Book a consultation and rest today.'
  return 'Stay hydrated and monitor your condition.'
}
