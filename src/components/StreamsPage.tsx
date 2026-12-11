import { useEffect, useId, useState } from 'react'
import { friendChannels, twitchChannel } from '../config/streams'
import Icon from './Icon'

type StreamStatus = 'checking' | 'online' | 'offline' | 'error'
type TwitchChannel = {
  name: string
  url: string
}
type TwitchPlayer = {
  addEventListener: (event: string, listener: () => void) => void
}
type TwitchPlayerConstructor = {
  new (elementId: string, options: {
    width: string
    height: string
    channel: string
    parent: string[]
    autoplay: boolean
    muted: boolean
    layout: 'video'
  }): TwitchPlayer
  READY: string
  ONLINE: string
  OFFLINE: string
}

declare global {
  interface Window {
    Twitch?: { Player: TwitchPlayerConstructor }
  }
}

const statusLabels: Record<StreamStatus, string> = {
  checking: 'Перевіряємо ефір',
  online: 'У прямому ефірі',
  offline: 'Офлайн',
  error: 'Статус недоступний',
}

function TwitchStreamWindow({ channel, featured = false }: { channel: TwitchChannel; featured?: boolean }) {
  const generatedId = useId()
  const playerId = `twitch-player-${generatedId.replace(/:/g, '')}`
  const [status, setStatus] = useState<StreamStatus>('checking')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    let cancelled = false
    let playerReady = false
    let statusReceived = false
    let readyTimeout: number | undefined
    let statusTimeout: number | undefined
    let script = document.querySelector<HTMLScriptElement>('script[data-twitch-player-api]')

    const fail = (message: string) => {
      if (cancelled) return
      setStatus('error')
      setErrorMessage(message)
    }

    const clearStatusTimeout = () => {
      if (statusTimeout !== undefined) window.clearTimeout(statusTimeout)
      statusTimeout = undefined
    }

    const initializePlayer = () => {
      const twitch = window.Twitch
      if (!twitch || cancelled) {
        if (!cancelled) fail('Не вдалося ініціалізувати Twitch-плеєр.')
        return
      }

      try {
        const player = new twitch.Player(playerId, {
          width: '100%',
          height: '100%',
          channel: channel.name,
          parent: [window.location.hostname],
          autoplay: false,
          muted: true,
          layout: 'video',
        })

        player.addEventListener(twitch.Player.READY, () => {
          if (cancelled) return
          playerReady = true
          if (readyTimeout !== undefined) window.clearTimeout(readyTimeout)
          statusTimeout = window.setTimeout(() => {
            if (!cancelled && !statusReceived) {
              fail('Не вдалося отримати статус трансляції від Twitch.')
            }
          }, 6000)
        })
        player.addEventListener(twitch.Player.ONLINE, () => {
          if (cancelled) return
          statusReceived = true
          clearStatusTimeout()
          setStatus('online')
        })
        player.addEventListener(twitch.Player.OFFLINE, () => {
          if (cancelled) return
          statusReceived = true
          clearStatusTimeout()
          setStatus('offline')
        })

        readyTimeout = window.setTimeout(() => {
          if (!cancelled && !playerReady) {
            fail('Twitch-плеєр не відповів. Перевірте доступ до каналу напряму.')
          }
        }, 12_000)
      } catch {
        fail('Не вдалося створити Twitch-плеєр.')
      }
    }

    const onScriptLoad = () => {
      if (script) script.dataset.loaded = 'true'
      initializePlayer()
    }
    const onScriptError = () => {
      if (script) script.dataset.failed = 'true'
      fail('Не вдалося завантажити Twitch-плеєр.')
    }

    if (script?.dataset.failed === 'true') {
      script.remove()
      script = null
    }

    if (window.Twitch) {
      initializePlayer()
    } else {
      if (!script) {
        script = document.createElement('script')
        script.src = 'https://player.twitch.tv/js/embed/v1.js'
        script.async = true
        script.dataset.twitchPlayerApi = 'true'
      }

      if (script.dataset.loaded === 'true') {
        initializePlayer()
      } else {
        script.addEventListener('load', onScriptLoad)
        script.addEventListener('error', onScriptError)
        if (!script.isConnected) document.head.appendChild(script)
      }
    }

    return () => {
      cancelled = true
      if (readyTimeout !== undefined) window.clearTimeout(readyTimeout)
      clearStatusTimeout()
      script?.removeEventListener('load', onScriptLoad)
      script?.removeEventListener('error', onScriptError)
    }
  }, [channel.name, playerId])

  return (
    <section className={`stream-window ${featured ? 'stream-window-featured' : 'stream-window-compact'}`} aria-label={`Twitch канал ${channel.name}`}>
      <div className="stream-window-bar">
        <div className={`stream-status status-${status}`}>
          <i />
          <span>{statusLabels[status]}</span>
        </div>
        <a className="stream-channel-name" href={channel.url} target="_blank" rel="noreferrer">
          twitch.tv/{channel.name}
        </a>
      </div>
      <div className={`stream-player-viewport ${status === 'online' ? 'is-live' : ''}`}>
        <div className="stream-player-frame" id={playerId} />
        {status !== 'online' && (
          <div className="stream-player-placeholder" aria-live="polite">
            <i />
            <span>
              {status === 'offline'
                ? 'Трансляція зараз офлайн'
                : status === 'error'
                  ? 'Плеєр Twitch недоступний'
                  : 'Підключаємо Twitch-плеєр'}
            </span>
          </div>
        )}
      </div>
      <div className="stream-window-footer">
        <span>
          {status === 'online'
            ? 'Трансляція вже йде.'
            : status === 'offline'
              ? 'Канал зараз офлайн.'
              : status === 'error'
                ? errorMessage
                : 'Перевіряємо статус каналу.'}
        </span>
        <a href={channel.url} target="_blank" rel="noreferrer">
          {featured ? 'Відкрити Twitch' : 'Дивитися'}
        </a>
      </div>
    </section>
  )
}

export default function StreamsPage() {
  return (
    <section className="app-page stream-page">
      <header className="stream-page-header">
        <div>
          <span className="stream-eyebrow">Twitch channel</span>
          <h1>Streams</h1>
        </div>
        <a className="stream-external-link" href={twitchChannel.url} target="_blank" rel="noreferrer">
          Відкрити канал <Icon name="external" size={15} />
        </a>
      </header>

      <TwitchStreamWindow channel={twitchChannel} featured />

      <section className="friend-streams" aria-labelledby="friend-streams-title">
        <div className="friend-streams-heading">
          <h2 id="friend-streams-title">Стріми друзів</h2>
          <span>Канали Twitch</span>
        </div>
        <div className="friend-stream-grid">
          {friendChannels.map((channel) => (
            <TwitchStreamWindow channel={channel} key={channel.name} />
          ))}
        </div>
      </section>
    </section>
  )
}
