import React from 'react'

interface PageHeroStat {
  label: string
  value: React.ReactNode
}

interface Props {
  title: string
  description: string
  stats?: PageHeroStat[]
  actions?: React.ReactNode
}

const PageHero: React.FC<Props> = ({ title, description, stats = [], actions }) => {
  return (
    <section className="oc-hero">
      <div className="oc-hero-copy">
        <span className="oc-kicker">OpenClash v1</span>
        <h1 className="oc-hero-title">{title}</h1>
        <p className="oc-hero-description">{description}</p>
      </div>
      <div className="oc-hero-rail">
        {stats.length > 0 && (
          <div className="oc-stat-grid">
            {stats.map((stat) => (
              <div key={stat.label} className="oc-stat-card">
                <span className="oc-stat-label">{stat.label}</span>
                <strong className="oc-stat-value">{stat.value}</strong>
              </div>
            ))}
          </div>
        )}
        {actions ? <div className="oc-actions-row">{actions}</div> : null}
      </div>
    </section>
  )
}

export default PageHero
