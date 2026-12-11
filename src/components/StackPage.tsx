import {
  additionalDetails,
  developerProfile,
  developerProjects,
  education,
  languages,
  otherProjects,
  technologyGroups,
} from '../config/stack'

export default function StackPage() {
  return (
    <article className="app-page stack-page">
      <header className="stack-header">
        <span className="stack-eyebrow">Профіль розробника</span>
        <h1>{developerProfile.role}</h1>
        <p>{developerProfile.about}</p>
      </header>

      <section className="stack-section">
        <h2>Технічний стек</h2>
        <div className="stack-groups">
          {technologyGroups.map((group) => (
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
        <h2>Досвід та проєкти</h2>
        <div className="project-list">
          {developerProjects.map((project) => (
            <article className="stack-project" key={project.name}>
              <div className="project-heading">
                <h3>{project.name}</h3>
                <span>{project.type}</span>
              </div>
              <p className="project-technologies"><strong>Технології:</strong> {project.technologies}</p>
              <ul className="stack-bullets">
                {project.tasks.map((task) => <li key={task}>{task}</li>)}
              </ul>
              {project.note && <p className="stack-note">{project.note}</p>}
            </article>
          ))}
        </div>
        <div className="other-projects">
          <h3>Інші проєкти</h3>
          <ul className="stack-bullets">
            {otherProjects.map((project) => <li key={project}>{project}</li>)}
          </ul>
        </div>
      </section>

      <div className="stack-footer-grid">
        <section className="stack-section">
          <h2>Освіта</h2>
          <h3 className="education-name">{education.institution}</h3>
          {education.details.map((detail) => <p className="stack-note" key={detail}>{detail}</p>)}
          <a className="education-link" href={education.website} target="_blank" rel="noreferrer">
            pitbddma.org.ua
          </a>
        </section>

        <section className="stack-section">
          <h2>Мови</h2>
          <ul className="stack-bullets">
            {languages.map((language) => <li key={language}>{language}</li>)}
          </ul>
        </section>

        <section className="stack-section">
          <h2>Додаткова інформація</h2>
          <ul className="stack-bullets">
            {additionalDetails.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        </section>
      </div>
    </article>
  )
}
