import { useState } from 'react'
import GeneratedGallery from '../components/GeneratedGallery'
import CommandPreview from '../components/CommandPreview'
import { syntheticGallery } from '../data/mockData'

function SyntheticGenerator() {
  const [form, setForm] = useState({
    numberOfFingerprints: 10,
    imageType: 'png',
    classDistribution: 'natural',
    noiseLevel: '0 2',
    scratchLevel: '0 1',
    rotation: 8,
    translation: 4,
    seed: 4621,
  })

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const command = `Anguli.exe -num ${form.numberOfFingerprints} -outdir ./output -itype ${form.imageType} -cdist ${form.classDistribution} -noise "${form.noiseLevel}" -scratch "${form.scratchLevel}" -rot ${form.rotation} -trans ${form.translation} -seed ${form.seed}`

  return (
    <div className="page-stack">
      <section className="panel-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Generator Setup</p>
            <h3>Synthetic Fingerprint Generator</h3>
          </div>
          <span className="badge">Mock form</span>
        </div>

        <div className="form-grid">
          <label>
            <span>Number of fingerprints</span>
            <input
              name="numberOfFingerprints"
              type="number"
              value={form.numberOfFingerprints}
              onChange={updateField}
            />
          </label>
          <label>
            <span>Image type</span>
            <select name="imageType" value={form.imageType} onChange={updateField}>
              <option value="png">png</option>
              <option value="jpg">jpg</option>
              <option value="bmp">bmp</option>
              <option value="tif">tif</option>
            </select>
          </label>
          <label>
            <span>Fingerprint class distribution</span>
            <select
              name="classDistribution"
              value={form.classDistribution}
              onChange={updateField}
            >
              <option value="natural">natural</option>
              <option value="arch">arch</option>
              <option value="tarch">tarch</option>
              <option value="right">right loop</option>
              <option value="left">left loop</option>
              <option value="dloop">double loop</option>
              <option value="whirl">whirl</option>
            </select>
          </label>
          <label>
            <span>Noise level</span>
            <input name="noiseLevel" value={form.noiseLevel} onChange={updateField} />
          </label>
          <label>
            <span>Scratch level</span>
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
          <label>
            <span>Seed</span>
            <input name="seed" type="number" value={form.seed} onChange={updateField} />
          </label>
        </div>

        <div className="action-row">
          <button type="button" className="primary-button">
            Generate Mock Batch
          </button>
          <span className="helper-badge">Frontend-only prototype action</span>
        </div>
      </section>

      <CommandPreview
        title="Command Preview"
        command={command}
        note="This preview mirrors the planned Anguli CLI structure but does not execute any backend process."
      />

      <GeneratedGallery
        title="Mock Generated Image Gallery"
        items={syntheticGallery}
        variant="synthetic"
      />
    </div>
  )
}

export default SyntheticGenerator
