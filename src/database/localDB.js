export async function saveRecord(record) {
  const data = JSON.parse(localStorage.getItem('mediverse-records') || '[]')
  data.push(record)
  localStorage.setItem('mediverse-records', JSON.stringify(data))
  return data
}

export async function getRecords() {
  return JSON.parse(localStorage.getItem('mediverse-records') || '[]')
}
