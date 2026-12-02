import { create } from 'zustand'
import anecdotesService from './services/anecdotes'

// const getId = () => (100000 * Math.random()).toFixed(0)
//
// const asObject = (anecdote) => ({
//   content: anecdote,
//   id: getId(),
//   votes: 0,
// })

const useAnecdoteStore = create((set) => ({
  anecdotes: [],
  filter: '',
  actions: {
    vote: async (id) => {
      const anecdote = useAnecdoteStore
        .getState()
        .anecdotes.find((n) => n.id === id)
      const updated = await anecdotesService.update(id, {
        ...anecdote,
        votes: anecdote.votes + 1,
      })
      set((state) => ({
        anecdotes: state.anecdotes.map((n) => (n.id === id ? updated : n)),
      }))
    },
    add: async (content) => {
      const newAnecdote = await anecdotesService.createNew(content)
      set((state) => ({ anecdotes: [...state.anecdotes, newAnecdote] }))
    },
    setFilter: (value) => {
      console.log(value)
      set(() => ({ filter: value }))
    },
    initialize: async () => {
      const anecdotes = await anecdotesService.getAll()
      set(() => ({ anecdotes }))
    },
  },
}))

export const useAnecdotes = () => useAnecdoteStore((state) => state.anecdotes)
export const useAnecdotesActions = () =>
  useAnecdoteStore((state) => state.actions)
export const useFilter = () => useAnecdoteStore((state) => state.filter)
