import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useAnecdoteStore } from './store'
import anecdotesService from './services/anecdotes'

vi.mock('./services/anecdotes', () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  },
}))

beforeEach(() => {
  useAnecdoteStore.setState({ anecdotes: [] })
  vi.clearAllMocks()
})

describe('anecdote store', () => {
  it('initialize anecdotes returned by the backend', async () => {
    const anecdotes = [
      { id: '1', content: 'first anecdote', votes: 0 },
      { id: '2', content: 'second anecdote', votes: 3 },
    ]
    anecdotesService.getAll.mockResolvedValue(anecdotes)

    await useAnecdoteStore.getState().actions.initialize()

    expect(anecdotesService.getAll).toHaveBeenCalledTimes(1)

    expect(useAnecdoteStore.getState().anecdotes).toEqual(anecdotes)
  })
})
