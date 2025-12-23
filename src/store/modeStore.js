import { create } from 'zustand'

export const useModeStore = create((set, get) => ({
  isWorldMode: true,
  isTransitioning: false,
  transitionPhase: 'idle', // 'idle', 'blur', 'morph', 'complete'
  
  toggleMode: () => {
    const { isTransitioning } = get()
    if (isTransitioning) return
    
    set({ isTransitioning: true, transitionPhase: 'blur' })
    
    // Phase 1: Blur everything (lens change effect)
    setTimeout(() => {
      set({ transitionPhase: 'morph' })
    }, 200)
    
    // Phase 2: Reality morph (colors/fonts interpolate)
    setTimeout(() => {
      set((state) => ({ 
        isWorldMode: !state.isWorldMode,
        transitionPhase: 'complete'
      }))
    }, 400)
    
    // Phase 3: Complete transition
    setTimeout(() => {
      set({ 
        isTransitioning: false, 
        transitionPhase: 'idle' 
      })
    }, 1200)
  },
  
  setTransitioning: (transitioning) => set({ isTransitioning: transitioning }),
}))