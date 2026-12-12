import { useState, type CSSProperties } from 'react'
import { contacts, contactsByLanguage } from '../config/profile'
import Icon from './Icon'
import { useLanguage } from '../i18n'

export default function Contacts() {
  const [copied, setCopied] = useState<string | null>(null)
  const { language, t } = useLanguage()
  const names = contactsByLanguage[language ?? 'uk']

  const copyContact = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(id)
      window.setTimeout(() => setCopied(null), 1200)
    } catch {
      setCopied(null)
    }
  }

  return (
    <section className="contacts-grid" aria-label={t.contacts}>
      {contacts.map((contact) => (
        <article className="contact-card" key={contact.id}>
          <a className="contact-main" href={contact.href} target={contact.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
            <span className="service-icon" style={{ '--service': contact.color } as CSSProperties}>{contact.glyph}</span>
            <span className="contact-text">
              <strong>{names[contact.id] ?? contact.name}</strong>
              <small>{contact.handle}</small>
            </span>
            <span className="external-icon"><Icon name="external" size={14} /></span>
          </a>
          <button type="button" className="copy-button" onClick={() => copyContact(contact.id, contact.copyValue)} aria-label={`${t.copy} ${contact.name}`}>
            <Icon name="copy" size={13} />
            {copied === contact.id && <span>{t.copiedLabel}</span>}
          </button>
        </article>
      ))}
    </section>
  )
}
