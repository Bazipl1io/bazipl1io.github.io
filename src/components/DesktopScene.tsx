import type { AppId } from '../config/apps'
import Tablet from './Tablet'

type Props = {
  isOpen: boolean
  activeApp: AppId
  onOpen: () => void
  onClose: () => void
  onAppChange: (app: AppId) => void
}

export default function DesktopScene(props: Props) {
  return (
    <main className={`desktop-scene ${props.isOpen ? 'is-open' : ''}`}>
      <div className="desk-shadow" />
      <Tablet {...props} />
    </main>
  )
}
