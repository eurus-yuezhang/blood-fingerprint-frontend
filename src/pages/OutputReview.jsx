import ImagePreview from '../components/ImagePreview'
import { analysisMock } from '../data/mockData'

function OutputReview({
  uploadedFilename,
  fileType,
  decodedStatus,
  imageDimensions,
  processingComplete,
  processingLabel,
  nfiqScore,
  visibleExplorerPoints,
  artifactItems,
  selectedArtifact,
  selectedArtifactId,
  setSelectedArtifactId,
  previewUrl,
  exportCaseReport,
}) {
  const artifactPreviewText = {
    a3: 'Prototype .min output prepared for parser integration.\nVisible points reflect the current frontend filter state.',
    a4: `Prototype NFIQ Result\nScore: ${nfiqScore === '--' ? 'Pending analysis run' : nfiqScore}`,
    a5: 'Prototype TXT export placeholder aligned with the desktop explorer workflow.',
  }

  return (
    <div className="page-stack">
      <section className="panel-card compact-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Case package</p>
            <h3>Output Review</h3>
          </div>
          <button type="button" className="secondary-button" onClick={exportCaseReport}>
            Export Report Placeholder
          </button>
        </div>
      </section>

      <section className="review-summary-grid">
        <article className="review-summary-card">
          <span>Case ID</span>
          <strong>{analysisMock.caseId}</strong>
        </article>
        <article className="review-summary-card">
          <span>Uploaded filename</span>
          <strong>{uploadedFilename}</strong>
        </article>
        <article className="review-summary-card">
          <span>File type</span>
          <strong>{fileType}</strong>
        </article>
        <article className="review-summary-card">
          <span>Decoded file status</span>
          <strong>{decodedStatus}</strong>
        </article>
        <article className="review-summary-card">
          <span>NFIQ score</span>
          <strong>{nfiqScore === '--' ? 'Pending analysis run' : nfiqScore}</strong>
        </article>
        <article className="review-summary-card">
          <span>Minutiae file generated</span>
          <strong>{processingComplete ? 'Yes, prototype' : 'Pending analysis run'}</strong>
        </article>
        <article className="review-summary-card">
          <span>Visible minutiae count</span>
          <strong>{visibleExplorerPoints.length}</strong>
        </article>
        <article className="review-summary-card">
          <span>Backend status</span>
          <strong>Prototype Mode / Backend Pending</strong>
        </article>
      </section>

      <section className="panel-card compact-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Artifacts</p>
            <h3>Output Artifacts</h3>
          </div>
          <span className="badge">{artifactItems.length} tracked items</span>
        </div>
        <div className="artifact-grid">
          {artifactItems.map((artifact) => (
            <button
              key={artifact.id}
              type="button"
              className={`artifact-card artifact-card--button ${selectedArtifactId === artifact.id ? 'is-active' : ''}`}
              onClick={() => setSelectedArtifactId(artifact.id)}
            >
              <span className="badge badge--outline">{artifact.label}</span>
              <strong>{artifact.filename}</strong>
              <p>{artifact.detail}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="two-column-grid">
        <section className="panel-card compact-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected artifact</p>
              <h3>{selectedArtifact.label}</h3>
            </div>
            <span className="badge badge--outline">{selectedArtifact.filename}</span>
          </div>

          {selectedArtifact.id === 'a1' ? (
            <ImagePreview
              title="Original Artifact Preview"
              imageSrc={previewUrl}
              alt={uploadedFilename}
              caption="Uploaded evidence image reflected in the prototype review package."
              metadata={[
                { label: 'File type', value: fileType },
                { label: 'Image dimensions', value: imageDimensions },
              ]}
              placeholderPattern="plain"
              variant="original"
            />
          ) : null}

          {selectedArtifact.id === 'a2' ? (
            <ImagePreview
              title="Converted Artifact Preview"
              caption="Prototype converted PNG preview prepared for analysis consumption."
              metadata={[
                { label: 'Decode status', value: decodedStatus },
                { label: 'Processing state', value: processingComplete ? 'Complete' : processingLabel },
              ]}
              placeholderPattern="enhanced"
              variant="processed"
            />
          ) : null}

          {['a3', 'a4', 'a5'].includes(selectedArtifact.id) ? (
            <pre className="artifact-detail-block">
              <code>{artifactPreviewText[selectedArtifact.id]}</code>
            </pre>
          ) : null}
        </section>

        <section className="panel-card compact-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Artifact details</p>
              <h3>Review Notes</h3>
            </div>
          </div>
          <div className="meta-list single-column-meta">
            <div className="meta-list__item">
              <span>Description</span>
              <strong>{selectedArtifact.detail}</strong>
            </div>
            <div className="meta-list__item">
              <span>Case status</span>
              <strong>{processingComplete ? 'Analysis ready for export review' : 'Waiting for analysis sequence'}</strong>
            </div>
            <div className="meta-list__item">
              <span>Prototype note</span>
              <strong>
                Results remain frontend-simulated until backend integration is connected, but the workflow mirrors the planned tool sequence.
              </strong>
            </div>
          </div>
        </section>
      </section>
    </div>
  )
}

export default OutputReview
