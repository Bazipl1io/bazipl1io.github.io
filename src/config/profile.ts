export type Contact = {
  id: string
  name: string
  handle: string
  href: string
  copyValue: string
  color: string
  glyph: string
}

import type { Language } from '../i18n'

export const profile = {
  name: 'Nazar Shvets',
  status: 'Online',
  location: {
    label: 'Україна · Харків',
    href: 'https://www.google.com/maps/search/?api=1&query=Kharkiv%2C%20Ukraine',
  },
}

export const contacts: Contact[] = [
  { id: 'telegram-channel', name: 'Telegram', handle: 'Канал · @Bazipl1', href: 'https://t.me/Bazipl1', copyValue: 'https://t.me/Bazipl1', color: '#2aabee', glyph: 'TG' },
  { id: 'telegram-work', name: 'Telegram для роботи', handle: '@Bazipl1io', href: 'https://t.me/Bazipl1io', copyValue: '@Bazipl1io', color: '#2aabee', glyph: 'TG' },
  { id: 'discord', name: 'Discord', handle: 'White Gear Party', href: 'https://discord.gg/Jpr3hTRZ5T', copyValue: 'https://discord.gg/Jpr3hTRZ5T', color: '#5865f2', glyph: 'DS' },
  { id: 'github', name: 'GitHub', handle: 'github.com/Bazipl1io', href: 'https://github.com/Bazipl1io', copyValue: 'https://github.com/Bazipl1io', color: '#f0f6fc', glyph: 'GH' },
  { id: 'twitch', name: 'Twitch', handle: 'twitch.tv/bazipl1', href: 'https://www.twitch.tv/bazipl1', copyValue: 'https://www.twitch.tv/bazipl1', color: '#9146ff', glyph: 'TV' },
  { id: 'youtube', name: 'YouTube', handle: '@bazipl1', href: 'https://www.youtube.com/@bazipl1', copyValue: 'https://www.youtube.com/@bazipl1', color: '#ff0033', glyph: 'YT' },
]

export const profileByLanguage: Record<Language, {
  status: string
  location: { label: string; href: string }
}> = {
  uk: {
    status: 'Онлайн',
    location: {
      label: 'Україна · Харків',
      href: 'https://www.google.com/maps/search/?api=1&query=Kharkiv%2C%20Ukraine',
    },
  },
  en: {
    status: 'Online',
    location: {
      label: 'Ukraine · Kharkiv',
      href: 'https://www.google.com/maps/search/?api=1&query=Kharkiv%2C%20Ukraine',
    },
  },
  ru: {
    status: 'Онлайн',
    location: {
      label: 'Украина · Харьков',
      href: 'https://www.google.com/maps/search/?api=1&query=Kharkiv%2C%20Ukraine',
    },
  },
}

export const contactsByLanguage: Record<Language, Record<string, string>> = {
  uk: {
    'telegram-channel': 'Канал',
    'telegram-work': 'Telegram для роботи',
  },
  en: {
    'telegram-channel': 'Channel',
    'telegram-work': 'Telegram for work',
  },
  ru: {
    'telegram-channel': 'Канал',
    'telegram-work': 'Telegram для работы',
  },
}
