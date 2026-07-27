export function runSymptomEngine(symptoms) {
  const score = symptoms.reduce((total, symptom) => total + symptom.weight, 0)
  return score > 4 ? 'Priority consultation advised' : 'Monitor and follow care guidance'
}
