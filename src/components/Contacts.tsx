import { useState, type CSSProperties } from 'react'
import { contacts } from '../config/profile'
import Icon from './Icon'

export default function Contacts() {
  const [copied, setCopied] = useState<string | null>(null)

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
    <section className="contacts-grid" aria-label="Контакты">
      {contacts.map((contact) => (
        <article className="contact-card" key={contact.id}>
          <a className="contact-main" href={contact.href} target={contact.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
            <span className="service-icon" style={{ '--service': contact.color } as CSSProperties}>{contact.glyph}</span>
            <span className="contact-text">
              <strong>{contact.name}</strong>
              <small>{contact.handle}</small>
            </span>
            <span className="external-icon"><Icon name="external" size={14} /></span>
          </a>
          <button type="button" className="copy-button" onClick={() => copyContact(contact.id, contact.copyValue)} aria-label={`Скопировать ${contact.name}`}>
            <Icon name="copy" size={13} />
            {copied === contact.id && <span>Скопировано</span>}
          </button>
        </article>
      ))}
    </section>
  )
}
