import React from 'react'

interface Props {
  title?: React.ReactNode
  description?: React.ReactNode
  actions?: React.ReactNode
  children: React.ReactNode
  className?: string
}

const SectionCard: React.FC<Props> = ({ title, description, actions, children, className = '' }) => {
  return (
    <section className={`oc-section ${className}`.trim()}>
      {(title || description || actions) && (
        <div className="oc-section-head">
          <div>
            {title ? <h2 className="oc-section-title">{title}</h2> : null}
            {description ? <p className="oc-section-description">{description}</p> : null}
          </div>
          {actions ? <div className="oc-section-actions">{actions}</div> : null}
        </div>
      )}
      <div>{children}</div>
    </section>
  )
}

export default SectionCard
