export function analyzeRisk(symptoms) {
  const risk = symptoms.length * 1.2
  return risk > 3 ? 'High' : risk > 1 ? 'Moderate' : 'Low'
}
