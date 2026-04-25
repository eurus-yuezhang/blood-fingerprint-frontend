import MetricCard from '../components/MetricCard'
import {
  expectedBackendResponse,
  overviewStats,
  pipelineSteps,
  supportedFormats,
  systemContributions,
  toolConnections,
} from '../data/mockData'

function Home() {
  return (
    <div className="page-stack">
      <section className="hero-panel">
        <div className="hero-panel__copy">
          <p className="eyebrow">Capstone Project 26 Group B</p>
          <h3>Blood Fingerprint Analysis Interface</h3>
          <p className="muted-copy">
            The final pipeline is focused on the refactored FpMV-style analysis workflow:
            image intake, decode or conversion, minutiae detection, NFIQ scoring, and
            review-ready outputs.
          </p>
        </div>
        <div className="hero-panel__signal">
          <span className="badge">Forensic analysis dashboard</span>
          <span className="badge badge--outline">Prototype Mode</span>
        </div>
      </section>

      <section className="metrics-grid">
        {overviewStats.map((metric) => (
          <MetricCard
            key={metric.label}
            label={metric.label}
            value={metric.value}
            detail={metric.detail}
          />
        ))}
      </section>

      <section className="panel-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Workflow</p>
            <h3>FPMV-Style Analysis Pipeline</h3>
          </div>
        </div>
        <div className="pipeline-grid">
          {pipelineSteps.map((step, index) => (
            <article key={step.title} className="pipeline-card">
              <span className="pipeline-card__index">{index + 1}</span>
              <h4>{step.title}</h4>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="two-column-grid">
        <section className="panel-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Roles</p>
              <h3>System Contributions</h3>
            </div>
          </div>
          <div className="contribution-list">
            {systemContributions.map((item) => (
              <article key={item.group} className="contribution-card">
                <strong>{item.group}</strong>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="panel-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Tools</p>
              <h3>Planned Tool Connections</h3>
            </div>
          </div>
          <ul className="detail-list">
            {toolConnections.map((tool) => (
              <li key={tool}>
                <span className="file-list__dot"></span>
                <code>{tool}</code>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="panel-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Formats</p>
            <h3>Supported Image Inputs</h3>
          </div>
        </div>
        <div className="tag-list">
          {supportedFormats.map((format) => (
            <span key={format} className="tag-pill">
              {format}
            </span>
          ))}
        </div>
      </section>

      <section className="panel-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Integration</p>
            <h3>Expected Backend Response</h3>
          </div>
        </div>
        <div className="tag-list">
          {expectedBackendResponse.map((field) => (
            <span key={field} className="tag-pill">
              <code>{field}</code>
            </span>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
