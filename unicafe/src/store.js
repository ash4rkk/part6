import { create } from 'zustand'

const useCounterStore = create((set) => ({
  good: 0,
  bad: 0,
  neutral: 0,
  all: 0,
  actions: {
    good: () => set((state) => ({ good: state.good + 1, all: state.all + 1 })),
    bad: () => set((state) => ({ bad: state.bad + 1, all: state.all + 1 })),
    neutral: () =>
      set((state) => ({ neutral: state.neutral + 1, all: state.all + 1 })),
  },
}))

export const useCounter = (type) => {
  return useCounterStore((state) => state[type])
}
export const useCounterControls = () => {
  return useCounterStore((state) => state.actions)
}
