function GeneratedGallery({ title, items, variant = 'gallery' }) {
  return (
    <section className="panel-card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Outputs</p>
          <h3>{title}</h3>
        </div>
        <span className="badge">{items.length} assets</span>
      </div>

      <div className="gallery-grid">
        {items.map((item) => (
          <article key={item.id} className="gallery-card">
            <div className={`gallery-card__image gallery-card__image--${variant}`}>
              <span>{item.tag}</span>
            </div>
            <div className="gallery-card__body">
              <strong>{item.title}</strong>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default GeneratedGallery
