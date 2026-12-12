import { useEffect, useId, useState } from 'react'
import { friendChannels, twitchChannel } from '../config/streams'
import Icon from './Icon'
import { useLanguage } from '../i18n'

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

function TwitchStreamWindow({ channel, featured = false }: { channel: TwitchChannel; featured?: boolean }) {
  const { t } = useLanguage()
  const statusLabels: Record<StreamStatus, string> = {
    checking: t.statusChecking,
    online: t.statusOnline,
    offline: t.statusOffline,
    error: t.statusError,
  }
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
        if (!cancelled) fail(t.initError)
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
              fail(t.statusErrorText)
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
            fail(t.noPlayerResponse)
          }
        }, 12_000)
      } catch {
        fail(t.createPlayerError)
      }
    }

    const onScriptLoad = () => {
      if (script) script.dataset.loaded = 'true'
      initializePlayer()
    }
    const onScriptError = () => {
      if (script) script.dataset.failed = 'true'
      fail(t.loadPlayerError)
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
  }, [
    channel.name,
    playerId,
    t.initError,
    t.statusErrorText,
    t.noPlayerResponse,
    t.createPlayerError,
    t.loadPlayerError,
  ])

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
                ? t.offlineText
                : status === 'error'
                  ? t.playerUnavailable
                  : t.connecting}
            </span>
          </div>
        )}
      </div>
      <div className="stream-window-footer">
        <span>
          {status === 'online'
            ? t.liveText
            : status === 'offline'
              ? t.offlineChannelText
              : status === 'error'
                ? errorMessage
                : t.checkingText}
        </span>
        <a href={channel.url} target="_blank" rel="noreferrer">
          {featured ? t.openTwitch : t.watch}
        </a>
      </div>
    </section>
  )
}

export default function StreamsPage() {
  const { t } = useLanguage()
  return (
    <section className="app-page stream-page">
      <header className="stream-page-header">
        <div>
          <span className="stream-eyebrow">{t.twitchChannel}</span>
          <h1>{t.streams}</h1>
        </div>
        <a className="stream-external-link" href={twitchChannel.url} target="_blank" rel="noreferrer">
          {t.openChannel} <Icon name="external" size={15} />
        </a>
      </header>

      <TwitchStreamWindow channel={twitchChannel} featured />

      <section className="friend-streams" aria-labelledby="friend-streams-title">
        <div className="friend-streams-heading">
          <h2 id="friend-streams-title">{t.friendStreams}</h2>
          <span>{t.twitchChannels}</span>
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
