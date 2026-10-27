const baseUrl = 'http://localhost:3001/notes'

cosnt getAll = async () => {
  const response = await fetch(baseUrl)

  if (!response.ok) {
    throw new Error('Failed to fetch notes')
  }

  return await response.json()
}

export default { getAll }
