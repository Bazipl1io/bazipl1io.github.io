import { useEffect, useState } from 'react'
import DesktopScene from './components/DesktopScene'
import type { AppId } from './config/apps'
import { LanguageProvider, useLanguage, type Language } from './i18n'

function LanguageSelector() {
  const { setLanguage, t } = useLanguage()
  const options: { code: Language; label: string; native: string }[] = [
    { code: 'uk', label: 'UA', native: 'Українська' },
    { code: 'en', label: 'EN', native: 'English' },
    { code: 'ru', label: 'RU', native: 'Русский' },
  ]

  return (
    <main className="language-selector" aria-label={t.chooseLanguage}>
      <div className="language-card">
        <span className="language-kicker">Nazar Shvets</span>
        <h1>{t.chooseLanguage}</h1>
        <div className="language-options">
          {options.map((option) => (
            <button
              type="button"
              key={option.code}
              onClick={() => setLanguage(option.code)}
              className="language-option"
            >
              <strong>{option.label}</strong>
              <span>{option.native}</span>
            </button>
          ))}
        </div>
      </div>
    </main>
  )
}

function AppContent() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeApp, setActiveApp] = useState<AppId>('home')
  const { language } = useLanguage()

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) setIsOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  if (!language) return <LanguageSelector />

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

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}

export default App
