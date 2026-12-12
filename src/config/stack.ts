export const developerProfile = {
  role: 'Junior Python / Full-Stack Developer',
  about:
    'Початківець-розробник із досвідом створення власних проєктів та участі у спільній розробці вебзастосунків, API та Discord-ботів. Основний напрям — Python Backend і веброзробка. Маю досвід роботи з frontend на React та JavaScript. Цікавлюся новими технологіями, автоматизацією та використанням AI-інструментів у розробці.',
}

export const technologyGroups = [
  {
    title: 'Основні технології',
    items: ['Python', 'FastAPI', 'JavaScript', 'React', 'TypeScript · базовий рівень', 'SQL · базові знання'],
  },
  {
    title: 'Додаткові технології',
    items: ['HTML', 'CSS', 'SQLite', 'JSON', 'REST API', 'Flask', 'HTTPX', 'Requests', 'aiohttp', 'Discord.py', 'Aiogram', 'Discord API', 'OAuth2', 'Git · базовий', 'GitHub · базовий'],
  },
  {
    title: 'Інші мови програмування',
    items: ['C# · початковий рівень', 'Java · початковий рівень', 'Rust · початковий рівень'],
  },
  {
    title: 'AI-інструменти',
    items: ['Claude Code', 'OpenAI Codex', 'GitHub Copilot'],
    note: 'Використовую AI-асистентів для написання, аналізу, налагодження та рефакторингу коду.',
  },
]

export const developerProjects = [
  {
    name: 'White Gear Party',
    type: 'Community Platform · спільний проєкт, у розробці',
    technologies: 'Python, FastAPI, React, TypeScript, Vite, SQLite, Pydantic, HTTPX, Discord API',
    tasks: [
      'Розробка frontend на React та TypeScript і backend API на FastAPI.',
      'Інтеграція авторизації через Discord OAuth2 та перевірка учасників через Discord API.',
      'Реалізація профілів користувачів, таблиці рейтингу й адміністративного інтерфейсу.',
    ],
    note: 'Частина функціоналу перебуває на стадії прототипування.',
  },
  {
    name: 'Discord Community Ecosystem',
    type: 'Спільна розробка з іншим розробником',
    technologies: 'Python, Flask, Discord.py, SQLite, JSON, HTML, CSS, JavaScript, aiohttp, Requests',
    tasks: [
      'Участь у розробці Discord-бота та вебсайту спільноти.',
      'Робота з наявним кодом, окремими компонентами й інтеграціями Discord.',
      'Розробка функцій ігрової економіки, предметів та інвентарю.',
      'Участь у переробці та реорганізації структури проєкту.',
    ],
  },
]

export const otherProjects = [
  'Telegram-боти на Python з Aiogram',
  'REST API та невеликі backend-сервіси',
  'Десктопні застосунки й системні утиліти на Python',
  'Ігрові прототипи та невеликі 2D/3D-проєкти',
  'Експерименти з автоматизацією та локальними AI-інструментами',
]

export const education = {
  institution: 'ВСП «Краматорський фаховий коледж промисловості, ІТ та бізнесу ДДМА»',
  details: ['4-й курс', 'Напрям підготовки: кібербезпека'],
  website: 'https://pitbddma.org.ua/',
}

export const languages = [
  'Українська — рідна',
  'Російська — вільне володіння',
  'Англійська — A1–A2, початковий рівень; розумію нескладні технічні тексти з певними труднощами.',
]

export const additionalDetails = [
  'Досвід роботи з власними та спільними проєктами.',
  'Уміння розбиратися в наявному коді.',
  'Готовність вивчати нові технології.',
  'Інтерес до Backend, Full-Stack та системної розробки.',
]

import type { Language } from '../i18n'

export type LocalizedStack = {
  role: string
  about: string
  groups: { title: string; items: string[]; note?: string }[]
  projects: { name: string; type: string; technologies: string; tasks: string[]; note?: string }[]
  other: string[]
  education: { institution: string; details: string[]; website: string }
  languages: string[]
  additional: string[]
}

export const stackByLanguage: Record<Language, LocalizedStack> = {
  uk: {
    role: developerProfile.role,
    about: developerProfile.about,
    groups: technologyGroups,
    projects: developerProjects,
    other: otherProjects,
    education,
    languages,
    additional: additionalDetails,
  },
  en: {
    role: 'Junior Python / Full-Stack Developer',
    about: 'A junior developer with experience creating personal projects and contributing to collaborative web applications, APIs, and Discord bots. My main focus is Python backend and web development. I have React and JavaScript frontend experience and am interested in new technologies, automation, and AI-assisted development.',
    groups: [
      { title: 'Core technologies', items: ['Python', 'FastAPI', 'JavaScript', 'React', 'TypeScript · basic', 'SQL · basic knowledge'] },
      { title: 'Additional technologies', items: ['HTML', 'CSS', 'SQLite', 'JSON', 'REST API', 'Flask', 'HTTPX', 'Requests', 'aiohttp', 'Discord.py', 'Aiogram', 'Discord API', 'OAuth2', 'Git · basic', 'GitHub · basic'] },
      { title: 'Other programming languages', items: ['C# · beginner', 'Java · beginner', 'Rust · beginner'] },
      { title: 'AI tools', items: ['Claude Code', 'OpenAI Codex', 'GitHub Copilot'], note: 'I use AI assistants for writing, analyzing, debugging, and refactoring code.' },
    ],
    projects: [
      { name: 'White Gear Party', type: 'Community platform · collaborative project, in development', technologies: 'Python, FastAPI, React, TypeScript, Vite, SQLite, Pydantic, HTTPX, Discord API', tasks: ['Developing a React and TypeScript frontend and FastAPI backend.', 'Integrating Discord OAuth2 authentication and Discord API member checks.', 'Implementing user profiles, a leaderboard, and an administrative interface.'], note: 'Some features are still at the prototyping stage.' },
      { name: 'Discord Community Ecosystem', type: 'Collaborative development with another developer', technologies: 'Python, Flask, Discord.py, SQLite, JSON, HTML, CSS, JavaScript, aiohttp, Requests', tasks: ['Participating in Discord bot and community website development.', 'Working with existing code, components, and Discord integrations.', 'Developing in-game economy, item, and inventory features.', 'Helping reorganize and refactor the project structure.'] },
    ],
    other: ['Python Telegram bots with Aiogram', 'REST APIs and small backend services', 'Python desktop applications and system utilities', 'Game prototypes and small 2D/3D projects', 'Automation and local AI tool experiments'],
    education: { institution: 'Professional College of Industry, IT and Business, D.D. MIA — VSP', details: ['4th year', 'Field of study: cybersecurity'], website: 'https://pitbddma.org.ua/' },
    languages: ['Ukrainian — native', 'Russian — fluent', 'English — A1–A2, basic; can understand simple technical text with some difficulty'],
    additional: ['Experience with personal and collaborative projects.', 'Ability to understand existing code.', 'Ready to learn new technologies.', 'Interest in backend, full-stack, and systems development.'],
  },
  ru: {
    role: 'Junior Python / Full-Stack Developer',
    about: 'Начинающий разработчик с опытом создания собственных проектов и участия в совместной разработке веб-приложений, API и Discord-ботов. Основное направление — Python Backend и веб-разработка. Имею опыт frontend-разработки на React и JavaScript. Интересуюсь новыми технологиями, автоматизацией и применением AI-инструментов.',
    groups: [
      { title: 'Основные технологии', items: ['Python', 'FastAPI', 'JavaScript', 'React', 'TypeScript · базовый уровень', 'SQL · базовые знания'] },
      { title: 'Дополнительные технологии', items: ['HTML', 'CSS', 'SQLite', 'JSON', 'REST API', 'Flask', 'HTTPX', 'Requests', 'aiohttp', 'Discord.py', 'Aiogram', 'Discord API', 'OAuth2', 'Git · базовый', 'GitHub · базовый'] },
      { title: 'Другие языки программирования', items: ['C# · начальный уровень', 'Java · начальный уровень', 'Rust · начальный уровень'] },
      { title: 'AI-инструменты', items: ['Claude Code', 'OpenAI Codex', 'GitHub Copilot'], note: 'Использую AI-ассистентов для написания, анализа, отладки и рефакторинга кода.' },
    ],
    projects: [
      { name: 'White Gear Party', type: 'Community Platform · совместный проект, в разработке', technologies: 'Python, FastAPI, React, TypeScript, Vite, SQLite, Pydantic, HTTPX, Discord API', tasks: ['Разработка frontend на React и TypeScript и backend API на FastAPI.', 'Интеграция Discord OAuth2 и проверка участников через Discord API.', 'Реализация профилей пользователей, таблицы рейтинга и административного интерфейса.'], note: 'Часть функционала находится на стадии прототипирования.' },
      { name: 'Discord Community Ecosystem', type: 'Совместная разработка с другим разработчиком', technologies: 'Python, Flask, Discord.py, SQLite, JSON, HTML, CSS, JavaScript, aiohttp, Requests', tasks: ['Участие в разработке Discord-бота и сайта сообщества.', 'Работа с существующим кодом, компонентами и Discord-интеграциями.', 'Разработка игровой экономики, предметов и инвентаря.', 'Участие в реорганизации и рефакторинге структуры проекта.'] },
    ],
    other: ['Telegram-боты на Python с Aiogram', 'REST API и небольшие backend-сервисы', 'Desktop-приложения и системные утилиты на Python', 'Игровые прототипы и небольшие 2D/3D-проекты', 'Эксперименты с автоматизацией и локальными AI-инструментами'],
    education: { institution: 'Профессиональный колледж промышленности, ИТ и бизнеса ДГМА — ВСП', details: ['4-й курс', 'Направление подготовки: кибербезопасность'], website: 'https://pitbddma.org.ua/' },
    languages: ['Украинский — родной', 'Русский — свободное владение', 'Английский — A1–A2, начальный уровень; понимаю простые технические тексты с некоторыми трудностями'],
    additional: ['Опыт работы с собственными и совместными проектами.', 'Умение разбирать существующий код.', 'Готовность изучать новые технологии.', 'Интерес к Backend, Full-Stack и системной разработке.'],
  },
}
