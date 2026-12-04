import { useAuth } from '../auth/AuthContext'
import './HomePage.css'

const projects = [
  {
    name: 'Website redesign',
    detail: 'Refresh the customer experience',
    progress: 72,
    color: 'violet',
    initials: 'WR',
    due: 'May 24',
  },
  {
    name: 'Mobile app launch',
    detail: 'A smoother way to stay connected',
    progress: 48,
    color: 'blue',
    initials: 'MA',
    due: 'Jun 02',
  },
  {
    name: 'Brand guidelines',
    detail: 'One voice, across every touchpoint',
    progress: 89,
    color: 'amber',
    initials: 'BG',
    due: 'Jun 08',
  },
]

function HomePage() {
  const { isAuthenticated, logout } = useAuth()

  if (!isAuthenticated) {
    return (
      <main className="home-page home-page--signed-out">
        <div className="signed-out-card">
          <span className="home-brand-mark" aria-hidden="true">✦</span>
          <h1>You're signed out</h1>
          <p>Sign in to get back to your workspace.</p>
        </div>
      </main>
    )
  }

  return (
    <main className="home-page">
      <aside className="home-sidebar">
        <a className="home-brand" href="#" aria-label="Forma home">
          <span className="home-brand-mark" aria-hidden="true">✦</span>
          <span>forma</span>
        </a>

        <div className="home-workspace">
          <span className="workspace-avatar">S</span>
          <span className="workspace-copy">
            <strong>Studio North</strong>
            <small>Workspace</small>
          </span>
          <span className="workspace-chevron" aria-hidden="true">⌄</span>
        </div>

        <nav className="home-nav" aria-label="Main navigation">
          <span className="nav-section-label">WORKSPACE</span>
          <a className="home-nav-link is-active" href="#overview">
            <span className="nav-icon" aria-hidden="true">⌂</span> Overview
          </a>
          <a className="home-nav-link" href="#projects">
            <span className="nav-icon" aria-hidden="true">▦</span> Projects
            <span className="nav-count">8</span>
          </a>
          <a className="home-nav-link" href="#activity">
            <span className="nav-icon" aria-hidden="true">◷</span> Activity
          </a>
          <a className="home-nav-link" href="#team">
            <span className="nav-icon" aria-hidden="true">♧</span> Team
          </a>

          <span className="nav-section-label nav-section-label--spaced">YOUR SPACE</span>
          <a className="home-nav-link" href="#tasks">
            <span className="nav-icon" aria-hidden="true">☷</span> My tasks
            <span className="nav-count">4</span>
          </a>
          <a className="home-nav-link" href="#saved">
            <span className="nav-icon" aria-hidden="true">☆</span> Saved
          </a>
        </nav>

        <div className="sidebar-bottom">
          <a className="home-nav-link" href="#help">
            <span className="nav-icon" aria-hidden="true">?</span> Help center
          </a>
          <div className="sidebar-profile">
            <span className="profile-avatar">JD</span>
            <span className="profile-copy">
              <strong>Jordan Davis</strong>
              <small>Design lead</small>
            </span>
            <button className="logout-button" type="button" onClick={logout} aria-label="Log out" title="Log out">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M10 17l5-5-5-5M15 12H3m9-8h6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6" />
              </svg>
            </button>
          </div>
        </div>
      </aside>

      <section className="home-content" id="overview">
        <header className="home-topbar">
          <div className="breadcrumb"><span>Workspace</span><span aria-hidden="true">/</span><strong>Overview</strong></div>
          <div className="topbar-actions">
            <button className="icon-button notification-button" type="button" aria-label="Notifications">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0" />
              </svg>
              <span className="notification-dot" />
            </button>
            <span className="profile-avatar topbar-avatar">JD</span>
          </div>
        </header>

        <div className="home-main">
          <div className="welcome-row">
            <div>
              <p className="eyebrow">MONDAY, MAY 20, 2024</p>
              <h1>Good morning, Jordan <span aria-hidden="true">✦</span></h1>
              <p className="welcome-subtitle">Here’s what’s happening with your workspace today.</p>
            </div>
            <button className="primary-button" type="button">
              <span aria-hidden="true">＋</span> New project
            </button>
          </div>

          <section className="welcome-card" aria-label="Daily focus">
            <div className="welcome-card-copy">
              <span className="focus-tag"><span aria-hidden="true">✦</span> YOUR DAILY FOCUS</span>
              <h2>Make room for<br />great ideas.</h2>
              <p>Small steps add up. You’ve already made progress on 3 of your 4 priorities this week.</p>
              <a href="#tasks">View your priorities <span aria-hidden="true">→</span></a>
            </div>
            <div className="focus-art" aria-hidden="true">
              <span className="focus-orbit focus-orbit--one" />
              <span className="focus-orbit focus-orbit--two" />
              <span className="focus-sun">✦</span>
              <span className="focus-art-caption">MAKE<br />IT MATTER</span>
            </div>
            <div className="focus-card-note"><span className="note-spark">✳</span> A little progress<br />is still progress.</div>
          </section>

          <section className="stats-grid" aria-label="Workspace statistics">
            <article className="stat-card">
              <div className="stat-heading"><span>Active projects</span><span className="stat-icon stat-icon--purple">▦</span></div>
              <div className="stat-value">08 <span className="stat-change">+2 this month</span></div>
              <div className="stat-footer"><span className="mini-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></span><span>across your workspace</span></div>
            </article>
            <article className="stat-card">
              <div className="stat-heading"><span>Tasks completed</span><span className="stat-icon stat-icon--green">✓</span></div>
              <div className="stat-value">24 <span className="stat-change">+18% this week</span></div>
              <div className="stat-footer"><span className="stat-progress"><i /></span><span>of 30 tasks this week</span></div>
            </article>
            <article className="stat-card">
              <div className="stat-heading"><span>Team members</span><span className="stat-icon stat-icon--orange">♧</span></div>
              <div className="stat-value">12 <span className="stat-change stat-change--muted">across 3 teams</span></div>
              <div className="stat-footer avatar-stack" aria-label="Jordan, Alex, Sam and 9 more">
                <span>JD</span><span>AK</span><span>SM</span><span>+9</span>
              </div>
            </article>
          </section>

          <section className="projects-section" id="projects">
            <div className="section-heading">
              <div><h2>Your projects</h2><p>A little momentum goes a long way.</p></div>
              <a href="#all-projects" className="text-link">View all <span aria-hidden="true">→</span></a>
            </div>
            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.name}>
                  <div className="project-card-top">
                    <span className={`project-mark project-mark--${project.color}`}>{project.initials}</span>
                    <button className="more-button" type="button" aria-label={`More options for ${project.name}`}>···</button>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.detail}</p>
                  <div className="project-progress-label"><span>Progress</span><strong>{project.progress}%</strong></div>
                  <div className="project-progress"><span className={`progress-fill progress-fill--${project.color}`} style={{ width: `${project.progress}%` }} /></div>
                  <div className="project-card-footer">
                    <span className="project-people"><span>JD</span><span>{project.initials.slice(0, 2)}</span><span>+2</span></span>
                    <span className="project-due"><span aria-hidden="true">◷</span> {project.due}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <footer className="home-footer">Made for good work <span aria-hidden="true">✦</span></footer>
        </div>
      </section>
    </main>
  )
}

export default HomePage
