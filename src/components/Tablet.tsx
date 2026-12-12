import { useEffect, useRef, useState } from 'react'
import type { AppId } from '../config/apps'
import AppManager from './AppManager'
import Dock from './Dock'
import Icon from './Icon'
import SystemBar from './SystemBar'
import { useLanguage } from '../i18n'

type Props = {
  isOpen: boolean
  activeApp: AppId
  onOpen: () => void
  onClose: () => void
  onAppChange: (app: AppId) => void
}

export default function Tablet(props: Props) {
  const [isClosing, setIsClosing] = useState(false)
  const { t } = useLanguage()
  const closeTimer = useRef<number | null>(null)
  const isVisualOpen = props.isOpen && !isClosing

  useEffect(() => () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
  }, [])

  const closeTablet = () => {
    if (isClosing) return
    setIsClosing(true)
    closeTimer.current = window.setTimeout(() => {
      setIsClosing(false)
      props.onClose()
    }, 820)
  }

  return (
    <section
      className={`tablet-wrap ${isVisualOpen ? 'active' : ''}`}
      aria-label={props.isOpen ? t.tabletOpen : t.tabletOpenButton}
    >
      <div
        className={`tablet-button ${isVisualOpen ? 'open' : ''} ${isClosing ? 'closing' : ''}`}
        onClick={() => !props.isOpen && props.onOpen()}
        onKeyDown={(event) => {
          if (!props.isOpen && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault()
            props.onOpen()
          }
        }}
        role={props.isOpen ? undefined : 'button'}
        tabIndex={props.isOpen ? undefined : 0}
        aria-label={props.isOpen ? t.tabletOpen : t.tabletOpenButton}
        aria-expanded={props.isOpen}
      >
        <span className={`tablet-body ${isVisualOpen ? 'open' : 'closed'}`}>
          <span className="metal-edge" />
          <span className="side-details side-details-left" />
          <span className="side-details side-details-right" />
          <span className="side-button side-button-power" />
          <span className="side-button side-button-volume" />
          <span className="side-button side-button-volume-low" />
          <div className="tablet-bezel">
            <span className="sensor-rail"><i /><i /><i /></span>
            <span className="tablet-camera" />
            <span className={`tablet-screen ${isVisualOpen ? 'on' : 'closed'}`}>
              <span className="screen-reflection" />
              <div className="screen-wallpaper" />
              <span className="screen-vignette" />
              <div className="screen-interface" inert={!isVisualOpen}>
                <SystemBar onClose={closeTablet} />
                <main className="tablet-content">
                  <AppManager activeApp={props.activeApp} />
                </main>
                <Dock activeApp={props.activeApp} onAppChange={props.onAppChange} />
              </div>
            </span>
          </div>
          <span className="power-button"><Icon name="power" size={11} /></span>
        </span>
      </div>
    </section>
  )
}
