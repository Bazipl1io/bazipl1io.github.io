import { useEffect, useState } from 'react'
import DesktopScene from './components/DesktopScene'
import type { AppId } from './config/apps'

function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeApp, setActiveApp] = useState<AppId>('home')

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) setIsOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  return (
    <DesktopScene
      isOpen={isOpen}
      activeApp={activeApp}
      onOpen={() => setIsOpen(true)}
      onClose={() => setIsOpen(false)}
      onAppChange={setActiveApp}
    />
  )
}

export default App
