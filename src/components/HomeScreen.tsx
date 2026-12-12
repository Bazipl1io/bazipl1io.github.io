import { profile, profileByLanguage } from '../config/profile'
import avatarImage from '../assets/avatar.jpg'
import Contacts from './Contacts'
import { useLanguage } from '../i18n'

export default function HomeScreen() {
  const { language, t } = useLanguage()
  const localizedProfile = profileByLanguage[language ?? 'uk']
  return (
    <section className="home-screen app-page">
      <div className="profile-panel">
        <img className="avatar" src={avatarImage} alt={`${t.avatarAlt} ${profile.name}`} />
        <div className="profile-copy">
          <div className="profile-name-row">
            <h1>{profile.name}</h1>
            <span className="online-status"><i />{localizedProfile.status}</span>
          </div>
          <a className="profile-location" href={localizedProfile.location.href} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <span>{localizedProfile.location.label}</span>
          </a>
        </div>
      </div>
      <Contacts />
    </section>
  )
}
