export type AppId = 'home' | 'projects' | 'skills' | 'social' | 'about' | 'settings'

export type DockApp = {
  id: AppId
  name: string
}

export const dockApps: DockApp[] = [
  { id: 'home', name: 'Home' },
  { id: 'skills', name: 'Stack' },
  { id: 'social', name: 'Streams' },
]
