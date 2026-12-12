/* oxlint-disable react/only-export-components */
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Language = 'uk' | 'en' | 'ru'

type Translation = {
  tabletOpen: string
  tabletOpenButton: string
  tabletClose: string
  applications: string
  saving: string
  online: string
  location: string
  contacts: string
  copy: string
  copied: string
  system: string
  settings: string
  darkAppearance: string
  notifications: string
  privacy: string
  systemLanguage: string
  chooseLanguage: string
  continue: string
  streams: string
  twitchChannel: string
  openChannel: string
  friendStreams: string
  twitchChannels: string
  openTwitch: string
  watch: string
  checking: string
  onlineStream: string
  offline: string
  statusUnavailable: string
  offlineText: string
  playerUnavailable: string
  connecting: string
  liveText: string
  offlineChannelText: string
  playerErrorText: string
  checkingText: string
  stackEyebrow: string
  technicalStack: string
  experienceProjects: string
  technologies: string
  otherProjects: string
  education: string
  languages: string
  additionalInfo: string
  statusChecking: string
  statusOnline: string
  statusOffline: string
  statusError: string
  initError: string
  statusErrorText: string
  noPlayerResponse: string
  createPlayerError: string
  loadPlayerError: string
  copiedLabel: string
  avatarAlt: string
  profileStatus: string
}

const translations: Record<Language, Translation> = {
  uk: {
    tabletOpen: 'Планшет відкритий',
    tabletOpenButton: 'Натисніть, щоб відкрити планшет',
    tabletClose: 'Повернути планшет на стіл',
    applications: 'Додатки',
    saving: 'Економія',
    online: 'Онлайн',
    location: 'Україна · Харків',
    contacts: 'Контакти',
    copy: 'Скопіювати',
    copied: 'Скопійовано',
    system: 'Система',
    settings: 'Налаштування',
    darkAppearance: 'Темний вигляд',
    notifications: 'Сповіщення',
    privacy: 'Приватність',
    systemLanguage: 'Мова системи',
    chooseLanguage: 'Оберіть мову',
    continue: 'Продовжити',
    streams: 'Трансляції',
    twitchChannel: 'Канал Twitch',
    openChannel: 'Відкрити канал',
    friendStreams: 'Трансляції друзів',
    twitchChannels: 'Канали Twitch',
    openTwitch: 'Відкрити Twitch',
    watch: 'Дивитися',
    checking: 'Перевіряємо ефір',
    onlineStream: 'У прямому ефірі',
    offline: 'Офлайн',
    statusUnavailable: 'Статус недоступний',
    offlineText: 'Трансляція зараз офлайн',
    playerUnavailable: 'Плеєр Twitch недоступний',
    connecting: 'Підключаємо плеєр Twitch',
    liveText: 'Трансляція вже триває.',
    offlineChannelText: 'Канал зараз офлайн.',
    playerErrorText: 'Плеєр Twitch недоступний.',
    checkingText: 'Перевіряємо статус каналу.',
    stackEyebrow: 'Профіль розробника',
    technicalStack: 'Технічний стек',
    experienceProjects: 'Досвід та проєкти',
    technologies: 'Технології:',
    otherProjects: 'Інші проєкти',
    education: 'Освіта',
    languages: 'Мови',
    additionalInfo: 'Додаткова інформація',
    statusChecking: 'Перевіряємо ефір',
    statusOnline: 'У прямому ефірі',
    statusOffline: 'Офлайн',
    statusError: 'Статус недоступний',
    initError: 'Не вдалося ініціалізувати Twitch-плеєр.',
    statusErrorText: 'Не вдалося отримати статус трансляції від Twitch.',
    noPlayerResponse: 'Twitch-плеєр не відповів.',
    createPlayerError: 'Не вдалося створити Twitch-плеєр.',
    loadPlayerError: 'Не вдалося завантажити Twitch-плеєр.',
    copiedLabel: 'Скопійовано',
    avatarAlt: 'Аватар',
    profileStatus: 'Онлайн',
  },
  en: {
    tabletOpen: 'Tablet is open',
    tabletOpenButton: 'Press to open the tablet',
    tabletClose: 'Put the tablet back on the desk',
    applications: 'Applications',
    saving: 'Battery saver',
    online: 'Online',
    location: 'Ukraine · Kharkiv',
    contacts: 'Contacts',
    copy: 'Copy',
    copied: 'Copied',
    system: 'System',
    settings: 'Settings',
    darkAppearance: 'Dark appearance',
    notifications: 'Notifications',
    privacy: 'Privacy',
    systemLanguage: 'System language',
    chooseLanguage: 'Choose a language',
    continue: 'Continue',
    streams: 'Streams',
    twitchChannel: 'Twitch channel',
    openChannel: 'Open channel',
    friendStreams: 'Friend streams',
    twitchChannels: 'Twitch channels',
    openTwitch: 'Open Twitch',
    watch: 'Watch',
    checking: 'Checking stream',
    onlineStream: 'Live',
    offline: 'Offline',
    statusUnavailable: 'Status unavailable',
    offlineText: 'The stream is offline',
    playerUnavailable: 'Twitch player unavailable',
    connecting: 'Connecting to Twitch player',
    liveText: 'The stream is live.',
    offlineChannelText: 'The channel is currently offline.',
    playerErrorText: 'The Twitch player is unavailable.',
    checkingText: 'Checking channel status.',
    stackEyebrow: 'Developer profile',
    technicalStack: 'Technical stack',
    experienceProjects: 'Experience and projects',
    technologies: 'Technologies:',
    otherProjects: 'Other projects',
    education: 'Education',
    languages: 'Languages',
    additionalInfo: 'Additional information',
    statusChecking: 'Checking stream',
    statusOnline: 'Live',
    statusOffline: 'Offline',
    statusError: 'Status unavailable',
    initError: 'Could not initialize the Twitch player.',
    statusErrorText: 'Could not get the Twitch stream status.',
    noPlayerResponse: 'The Twitch player did not respond.',
    createPlayerError: 'Could not create the Twitch player.',
    loadPlayerError: 'Could not load the Twitch player.',
    copiedLabel: 'Copied',
    avatarAlt: 'Avatar',
    profileStatus: 'Online',
  },
  ru: {
    tabletOpen: 'Планшет открыт',
    tabletOpenButton: 'Нажмите, чтобы открыть планшет',
    tabletClose: 'Вернуть планшет на стол',
    applications: 'Приложения',
    saving: 'Экономия',
    online: 'Онлайн',
    location: 'Украина · Харьков',
    contacts: 'Контакты',
    copy: 'Скопировать',
    copied: 'Скопировано',
    system: 'Система',
    settings: 'Настройки',
    darkAppearance: 'Тёмное оформление',
    notifications: 'Уведомления',
    privacy: 'Приватность',
    systemLanguage: 'Язык системы',
    chooseLanguage: 'Выберите язык',
    continue: 'Продолжить',
    streams: 'Трансляции',
    twitchChannel: 'Канал Twitch',
    openChannel: 'Открыть канал',
    friendStreams: 'Стримы друзей',
    twitchChannels: 'Каналы Twitch',
    openTwitch: 'Открыть Twitch',
    watch: 'Смотреть',
    checking: 'Проверяем эфир',
    onlineStream: 'В прямом эфире',
    offline: 'Офлайн',
    statusUnavailable: 'Статус недоступен',
    offlineText: 'Трансляция сейчас офлайн',
    playerUnavailable: 'Плеер Twitch недоступен',
    connecting: 'Подключаем Twitch-плеер',
    liveText: 'Трансляция уже идёт.',
    offlineChannelText: 'Канал сейчас офлайн.',
    playerErrorText: 'Плеер Twitch недоступен.',
    checkingText: 'Проверяем статус канала.',
    stackEyebrow: 'Профиль разработчика',
    technicalStack: 'Технический стек',
    experienceProjects: 'Опыт и проекты',
    technologies: 'Технологии:',
    otherProjects: 'Другие проекты',
    education: 'Образование',
    languages: 'Языки',
    additionalInfo: 'Дополнительная информация',
    statusChecking: 'Проверяем эфир',
    statusOnline: 'В прямом эфире',
    statusOffline: 'Офлайн',
    statusError: 'Статус недоступен',
    initError: 'Не удалось инициализировать Twitch-плеер.',
    statusErrorText: 'Не удалось получить статус трансляции от Twitch.',
    noPlayerResponse: 'Twitch-плеер не ответил.',
    createPlayerError: 'Не удалось создать Twitch-плеер.',
    loadPlayerError: 'Не удалось загрузить Twitch-плеер.',
    copiedLabel: 'Скопировано',
    avatarAlt: 'Аватар',
    profileStatus: 'Онлайн',
  },
}

type LanguageContextValue = {
  language: Language | null
  setLanguage: (language: Language | null) => void
  t: Translation
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language | null>(() => {
    const saved = window.localStorage.getItem('site-language')
    return saved === 'uk' || saved === 'en' || saved === 'ru' ? saved : null
  })

  useEffect(() => {
    if (language) {
      window.localStorage.setItem('site-language', language)
      document.documentElement.lang = language
    } else {
      window.localStorage.removeItem('site-language')
    }
  }, [language])

  const setLanguage = (nextLanguage: Language | null) => setLanguageState(nextLanguage)
  const t = translations[language ?? 'en']

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useLanguage must be used inside LanguageProvider')
  return value
}

