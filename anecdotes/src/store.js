import { create } from 'zustand'
import anecdotesService from './services/anecdotes'
import { devtools } from 'zustand/middleware'

// const getId = () => (100000 * Math.random()).toFixed(0)
//
// const asObject = (anecdote) => ({
//   content: anecdote,
//   id: getId(),
//   votes: 0,
// })

/**
 * @typedef {{ id: string, content: string, votes: number }} Anecdote
 * @typedef {{
 * anecdotes: Anecdote[],
 * filter: string,
 * message: string,
 * actions: {
 * vote: (id: string) => Promise<void>,
 * add: (content: string) => Promise<void>,
 * remove: (id: string) => Promise<void>,
 * setFilter: (value: string) => void,
 * initialize: () => Promise<void>,
 * setNotification: (value: string) => void,
 * }
 * }} AnecdoteState
 */

export const useAnecdoteStore = create(
  devtools(
    /** @type {import('zustand').StateCreator<AnecdoteState>} */
    (
      (set) => ({
        anecdotes: [],
        filter: '',
        message: '',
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
              anecdotes: state.anecdotes.map((n) =>
                n.id === id ? updated : n,
              ),
            }))
          },
          add: async (content) => {
            const newAnecdote = await anecdotesService.createNew(content)
            set((state) => ({ anecdotes: [...state.anecdotes, newAnecdote] }))
          },
          remove: async (id) => {
            await anecdotesService.remove(id)
            set((state) => ({
              anecdotes: state.anecdotes.filter((n) => n.id !== id),
            }))
          },
          setFilter: (value) => {
            console.log(value)
            set(() => ({ filter: value }))
          },
          initialize: async () => {
            const anecdotes = await anecdotesService.getAll()
            set(() => ({ anecdotes }))
          },
          setNotification: (value) => {
            set(() => ({ message: value }))
            setTimeout(() => {
              set(() => ({ message: '' }))
            }, 5000)
          },
        },
      })
    ),
  ),
)

export const useAnecdotes = () => useAnecdoteStore((state) => state.anecdotes)
export const useAnecdotesActions = () =>
  useAnecdoteStore((state) => state.actions)
export const useFilter = () => useAnecdoteStore((state) => state.filter)
export const useNotification = () => useAnecdoteStore((state) => state.message)
