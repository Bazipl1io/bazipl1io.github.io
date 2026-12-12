import type { AppId } from '../config/apps'
import { dockApps } from '../config/apps'
import homeIcon from '../assets/home.png'
import stackIcon from '../assets/sugar-cubes.png'
import streamsIcon from '../assets/video-camera.png'
import { useLanguage } from '../i18n'

const imageIcons: Partial<Record<AppId, string>> = {
  home: homeIcon,
  skills: stackIcon,
  social: streamsIcon,
}

type Props = {
  activeApp: AppId
  onAppChange: (app: AppId) => void
}

export default function Dock({ activeApp, onAppChange }: Props) {
  const { t } = useLanguage()
  const names: Record<AppId, string> = {
    home: 'Home',
    projects: 'Projects',
    skills: 'Stack',
    social: t.streams,
    about: 'About',
    settings: t.settings,
  }
  return (
    <nav className="app-dock" aria-label={t.applications}>
      {dockApps.map((app) => (
        <button
          key={app.id}
          type="button"
          className={`dock-app ${activeApp === app.id ? 'active' : ''}`}
          onClick={() => onAppChange(app.id)}
          aria-label={names[app.id]}
        >
          {imageIcons[app.id] ? (
            <img className="dock-image" src={imageIcons[app.id]} alt="" />
          ) : (
            <span className={`dock-icon icon-${app.id}`} aria-hidden="true" />
          )}
          {activeApp === app.id && <span className="active-dot" />}
          <span className="dock-tooltip">{names[app.id]}</span>
        </button>
      ))}
    </nav>
  )
}
