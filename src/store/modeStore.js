import { create } from 'zustand'

export const useModeStore = create((set) => ({
  isWorldMode: true,
  isTransitioning: false,
  
  toggleMode: () => set((state) => {
    // Start transition
    set({ isTransitioning: true })
    
    // Complete transition after animation
    setTimeout(() => {
      set({ isTransitioning: false })
    }, 800)
    
    return { isWorldMode: !state.isWorldMode }
  }),
  
  setTransitioning: (transitioning) => set({ isTransitioning: transitioning }),
}))