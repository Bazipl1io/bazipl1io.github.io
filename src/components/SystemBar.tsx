import { useEffect, useState } from 'react'
import Icon from './Icon'
import { useLanguage } from '../i18n'

type Props = {
  onClose: () => void
}

export default function SystemBar({ onClose }: Props) {
  const { language, setLanguage, t } = useLanguage()
  const [now, setNow] = useState(() => new Date())
  const [quickOpen, setQuickOpen] = useState(false)
  const [wifi, setWifi] = useState(true)
  const [batterySaving, setBatterySaving] = useState(false)

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000)
    return () => window.clearInterval(timer)
  }, [])

  const locale = language === 'uk' ? 'uk-UA' : language === 'en' ? 'en-US' : 'ru-RU'
  const time = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' }).format(now)
  const date = new Intl.DateTimeFormat(locale, { weekday: 'short', day: 'numeric', month: 'short' }).format(now)
  const languageLabel = language === 'uk' ? 'UA' : language === 'en' ? 'EN' : 'RU'

  return (
    <header className="system-bar">
      <button className="back-control" type="button" onClick={onClose} aria-label={t.tabletClose}>
        <Icon name="back" size={15} />
      </button>
      <div
        className="system-status"
        role="button"
        tabIndex={0}
        onClick={() => setQuickOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            setQuickOpen((value) => !value)
          }
        }}
      >
        <span>{time}</span>
        <span className="status-date">{date}</span>
        <span className="status-language" title={t.systemLanguage}>{languageLabel}</span>
        <Icon name="wifi" size={15} />
        <Icon name="battery" size={16} />
        <Icon name="bell" size={14} />
      </div>

      {quickOpen && (
        <div className="quick-panel">
          <button className={wifi ? 'quick-item active' : 'quick-item'} type="button" onClick={() => setWifi((value) => !value)}>
            <Icon name="wifi" size={16} />
            <span>Wi-Fi</span>
          </button>
          <button className={batterySaving ? 'quick-item active' : 'quick-item'} type="button" onClick={() => setBatterySaving((value) => !value)}>
            <Icon name="battery" size={16} />
            <span>{t.saving}</span>
          </button>
          <div className="quick-language" role="group" aria-label={t.systemLanguage}>
            <span>{t.systemLanguage}</span>
            <div className="quick-language-options">
              {([
                ['uk', 'UA'],
                ['en', 'EN'],
                ['ru', 'RU'],
              ] as const).map(([code, label]) => (
                <button
                  type="button"
                  key={code}
                  className={language === code ? 'quick-language-option active' : 'quick-language-option'}
                  onClick={() => setLanguage(code)}
                  aria-pressed={language === code}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
