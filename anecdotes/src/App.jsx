import AnecdoteForm from './components/AnecdoteForm'
import AnecdoteList from './components/AnecdoteList'
import Filter from './components/Filter'
import { useEffect } from 'react'
import { useAnecdotesActions, useNotification } from './store'
import Notification from './components/Notification'

const App = () => {
  const message = useNotification()
  const { initialize } = useAnecdotesActions()
  useEffect(() => {
    initialize()
  }, [initialize])

  return (
    <div>
      <Notification message={message} />
      <Filter />
      <h2>Anecdotes</h2>
      <AnecdoteList />
      <AnecdoteForm />
    </div>
  )
}

export default App
