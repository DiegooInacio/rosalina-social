import { useId, useSyncExternalStore } from 'react'
import { getThemePreference, setThemePreference, subscribeTheme, type ThemePreference } from './theme'

export function ThemeSelector() {
  const id = useId()
  const preference = useSyncExternalStore(subscribeTheme, getThemePreference)
  return <div className="flex items-center gap-2">
    <label htmlFor={id} className="text-sm font-medium text-secondary">Tema</label>
    <div className="relative">
      <select id={id} value={preference} onChange={(event) => setThemePreference(event.target.value as ThemePreference)}
        title="Automático acompanha o tema do dispositivo"
        className="min-h-11 appearance-none rounded-lg border border-control bg-surface py-2 pl-3 pr-12 text-sm text-body">
        <option value="light">Claro</option>
        <option value="dark">Escuro</option>
        <option value="system">Automático</option>
      </select>
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
      </span>
    </div>
  </div>
}
