import { stackByLanguage } from '../config/stack'
import { useLanguage } from '../i18n'

export default function StackPage() {
  const { language, t } = useLanguage()
  const content = stackByLanguage[language ?? 'en']
  return (
    <article className="app-page stack-page">
      <header className="stack-header">
        <span className="stack-eyebrow">{t.stackEyebrow}</span>
        <h1>{content.role}</h1>
        <p>{content.about}</p>
      </header>

      <section className="stack-section">
        <h2>{t.technicalStack}</h2>
        <div className="stack-groups">
          {content.groups.map((group) => (
            <section className="stack-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul className="stack-tags">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
              {group.note && <p className="stack-note">{group.note}</p>}
            </section>
          ))}
        </div>
      </section>

      <section className="stack-section">
        <h2>{t.experienceProjects}</h2>
        <div className="project-list">
          {content.projects.map((project) => (
            <article className="stack-project" key={project.name}>
              <div className="project-heading">
                <h3>{project.name}</h3>
                <span>{project.type}</span>
              </div>
              <p className="project-technologies"><strong>{t.technologies}</strong> {project.technologies}</p>
              <ul className="stack-bullets">
                {project.tasks.map((task) => <li key={task}>{task}</li>)}
              </ul>
              {project.note && <p className="stack-note">{project.note}</p>}
            </article>
          ))}
        </div>
        <div className="other-projects">
          <h3>{t.otherProjects}</h3>
          <ul className="stack-bullets">
            {content.other.map((project) => <li key={project}>{project}</li>)}
          </ul>
        </div>
      </section>

      <div className="stack-footer-grid">
        <section className="stack-section">
          <h2>{t.education}</h2>
          <h3 className="education-name">{content.education.institution}</h3>
          {content.education.details.map((detail) => <p className="stack-note" key={detail}>{detail}</p>)}
          <a className="education-link" href={content.education.website} target="_blank" rel="noreferrer">
            pitbddma.org.ua
          </a>
        </section>

        <section className="stack-section">
          <h2>{t.languages}</h2>
          <ul className="stack-bullets">
            {content.languages.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section className="stack-section">
          <h2>{t.additionalInfo}</h2>
          <ul className="stack-bullets">
            {content.additional.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        </section>
      </div>
    </article>
  )
}
