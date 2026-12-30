import { create } from "zustand"

export const modes = ["Professional", "Engineer", "Explorer"] as const
export type Mode = typeof modes[number]
type Panel = "menu" | "search" | "tour" | "ask" | "modes" | null
type Preferences = {
  mode: Mode
  panel: Panel
  dark: boolean
  still: boolean
  open: (panel: Panel) => void
  choose: (mode: Mode) => void
  toggleTheme: () => void
  toggleMotion: () => void
}

function save(key: string, value: string) {
  document.documentElement.dataset[key] = value
  try { localStorage.setItem(key, value) } catch { /* Remains available for this visit. */ }
}

export const useStudio = create<Preferences>((set, get) => ({
  mode: "Professional", panel: null, dark: false, still: true,
  open: panel => set({ panel }),
  choose: mode => {
    save("mode", mode)
    set({ mode, panel: null })
  },
  toggleTheme: () => {
    const dark = !get().dark
    save("theme", dark ? "dark" : "light")
    set({ dark })
  },
  toggleMotion: () => {
    const still = !get().still
    save("motion", still ? "off" : "on")
    set({ still })
  },
}))

export function restorePreferences() {
  const settings = document.documentElement.dataset
  let mode: Mode = "Professional"
  try {
    const stored = localStorage.getItem("mode") as Mode
    if (modes.includes(stored)) mode = stored
  } catch { /* Use default. */ }
  settings.mode = mode
  useStudio.setState({ mode, dark: settings.theme === "dark", still: settings.motion === "off" })
  const query = matchMedia("(prefers-reduced-motion: reduce)")
  function update() {
    let still = query.matches
    try { still ||= localStorage.motion === "off" } catch { /* Use device setting. */ }
    settings.motion = still ? "off" : "on"
    useStudio.setState({ still })
  }
  query.addEventListener("change", update)
  return () => query.removeEventListener("change", update)
}
