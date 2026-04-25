function CommandPreview({ title, command, note }) {
  return (
    <section className="panel-card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">CLI Preview</p>
          <h3>{title}</h3>
        </div>
        <span className="badge badge--outline">Mock only</span>
      </div>
      <pre className="command-preview">
        <code>{command}</code>
      </pre>
      {note ? <p className="muted-copy">{note}</p> : null}
    </section>
  )
}

export default CommandPreview
