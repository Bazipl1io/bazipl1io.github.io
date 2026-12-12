import type { AppId } from '../config/apps'
import HomeScreen from './HomeScreen'
import StackPage from './StackPage'
import StreamsPage from './StreamsPage'
import { useLanguage } from '../i18n'

type Props = {
  activeApp: AppId
}

const demoContent: Record<Exclude<AppId, 'home' | 'settings' | 'skills' | 'social'>, { title: string; text: string; items: string[] }> = {
  projects: {
    title: 'Projects',
    text: 'Избранные работы и текущие эксперименты.',
    items: ['Digital workspace', 'Mobile interface', 'Brand system'],
  },
  about: {
    title: 'About',
    text: 'Персональная цифровая карта Alex Morgan.',
    items: ['Interface design', 'Front-end', 'Creative coding'],
  },
}

export default function AppManager({ activeApp }: Props) {
  const { language, t, setLanguage } = useLanguage()
  if (activeApp === 'home') return <HomeScreen />
  if (activeApp === 'skills') return <StackPage />
  if (activeApp === 'social') return <StreamsPage />

  if (activeApp === 'settings') {
    return (
      <section className="app-page settings-page">
        <div className="section-heading">
          <span>{t.system}</span>
          <h1>{t.settings}</h1>
        </div>
        <div className="settings-list">
          {[
            t.darkAppearance,
            t.notifications,
            t.privacy,
          ].map((label, index) => (
            <div className="setting-row" key={label}>
              <span>{label}</span>
              <button type="button" className={index === 0 ? 'toggle active' : 'toggle'} aria-label={label}><i /></button>
            </div>
          ))}
          <div className="setting-row language-setting">
            <span>{t.systemLanguage}</span>
            <div className="language-setting-buttons">
              {([['uk', 'UA'], ['en', 'EN'], ['ru', 'RU']] as const).map(([code, label]) => (
                <button
                  type="button"
                  key={code}
                  className={language === code ? 'language-chip active' : 'language-chip'}
                  onClick={() => setLanguage(code)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  const content = demoContent[activeApp]
  return (
    <section className="app-page demo-page">
      <div className="section-heading">
        <span>Workspace</span>
        <h1>{content.title}</h1>
        <p>{content.text}</p>
      </div>
      <div className="demo-grid">
        {content.items.map((item, index) => (
          <article key={item}>
            <span>0{index + 1}</span>
            <h2>{item}</h2>
            <div className="demo-line" />
          </article>
        ))}
      </div>
    </section>
  )
}
