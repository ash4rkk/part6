import { useAnecdotes, useAnecdotesActions, useFilter } from '../store'

const AnecdoteList = () => {
  const anecdotes = useAnecdotes()
  const { vote, setNotification, remove } = useAnecdotesActions()
  const filter = useFilter()

  const deleteButton = (anecdote) =>
    anecdote.votes === 0 && (
      <button onClick={() => remove(anecdote.id)}>delete</button>
    )
  return (
    <div>
      {anecdotes
        .toSorted((a, b) => b.votes - a.votes)
        .filter((anecdote) => anecdote.content.includes(filter))
        .map((anecdote) => (
          <div key={anecdote.id}>
            <div>{anecdote.content}</div>
            <div>
              has {anecdote.votes}
              <button
                onClick={() => {
                  vote(anecdote.id)
                  setNotification(`you voted '${anecdote.content}'`)
                }}
              >
                vote
              </button>
              {deleteButton(anecdote)}
            </div>
          </div>
        ))}
    </div>
  )
}

export default AnecdoteList
