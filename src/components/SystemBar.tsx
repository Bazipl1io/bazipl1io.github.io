import { useEffect, useState } from 'react'
import Icon from './Icon'

type Props = {
  onClose: () => void
}

export default function SystemBar({ onClose }: Props) {
  const [now, setNow] = useState(() => new Date())
  const [quickOpen, setQuickOpen] = useState(false)
  const [wifi, setWifi] = useState(true)
  const [batterySaving, setBatterySaving] = useState(false)

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000)
    return () => window.clearInterval(timer)
  }, [])

  const time = new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit' }).format(now)
  const date = new Intl.DateTimeFormat('ru-RU', { weekday: 'short', day: 'numeric', month: 'short' }).format(now)

  return (
    <header className="system-bar">
      <button className="back-control" type="button" onClick={onClose} aria-label="Вернуть планшет на стол">
        <Icon name="back" size={15} />
      </button>
      <div className="system-status" role="button" tabIndex={0} onClick={() => setQuickOpen((value) => !value)} onKeyDown={(event) => event.key === 'Enter' && setQuickOpen((value) => !value)}>
        <span>{time}</span>
        <span className="status-date">{date}</span>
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
            <span>Экономия</span>
          </button>
        </div>
      )}
    </header>
  )
}
