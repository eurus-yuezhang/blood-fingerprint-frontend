import { useState } from 'react'
import GeneratedGallery from '../components/GeneratedGallery'
import CommandPreview from '../components/CommandPreview'
import { impressionGallery } from '../data/mockData'

function ImpressionGenerator() {
  const [form, setForm] = useState({
    sourcePlaceholder: './FingerPrints',
    impressionsPerFingerprint: 3,
    noiseLevel: '0 3',
    scratchLevel: '0 2',
    rotation: 6,
    translation: 3,
  })

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const command = `Anguli.exe -indir ${form.sourcePlaceholder} -impr -ni ${form.impressionsPerFingerprint} -noise "${form.noiseLevel}" -scratch "${form.scratchLevel}" -rot ${form.rotation} -trans ${form.translation}`

  return (
    <div className="page-stack">
      <section className="panel-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Impression Setup</p>
            <h3>Impression Generator</h3>
          </div>
          <span className="badge">Mock form</span>
        </div>

        <div className="form-grid">
          <label className="form-grid__wide">
            <span>Input folder / source fingerprint placeholder</span>
            <input
              name="sourcePlaceholder"
              value={form.sourcePlaceholder}
              onChange={updateField}
            />
          </label>
          <label>
            <span>Impressions per fingerprint</span>
            <input
              name="impressionsPerFingerprint"
              type="number"
              value={form.impressionsPerFingerprint}
              onChange={updateField}
            />
          </label>
          <label>
            <span>Noise</span>
            <input name="noiseLevel" value={form.noiseLevel} onChange={updateField} />
          </label>
          <label>
            <span>Scratch</span>
            <input name="scratchLevel" value={form.scratchLevel} onChange={updateField} />
          </label>
          <label>
            <span>Rotation</span>
            <input name="rotation" type="number" value={form.rotation} onChange={updateField} />
          </label>
          <label>
            <span>Translation</span>
            <input
              name="translation"
              type="number"
              value={form.translation}
              onChange={updateField}
            />
          </label>
        </div>

        <div className="action-row">
          <button type="button" className="primary-button">
            Generate Mock Impressions
          </button>
          <span className="helper-badge">Waiting for Anguli executable integration</span>
        </div>
      </section>

      <CommandPreview
        title="Command Preview"
        command={command}
        note="This preview reflects the planned impression-only Anguli mode using -indir and -impr."
      />

      <GeneratedGallery
        title="Mock Generated Impression Gallery"
        items={impressionGallery}
        variant="impression"
      />
    </div>
  )
}

export default ImpressionGenerator
