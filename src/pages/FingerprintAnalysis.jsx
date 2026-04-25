import UploadPanel from '../components/UploadPanel'
import MetricCard from '../components/MetricCard'
import ImagePreview from '../components/ImagePreview'
import { analysisMock, supportedFormats } from '../data/mockData'

function FingerprintAnalysis({
  uploadedFile,
  previewUrl,
  uploadedFilename,
  fileType,
  sourceFormat,
  imageDimensions,
  rawDimensions,
  isRawFile,
  handleFileUpload,
  handleRawDimensionChange,
  analysisControls,
  handleAnalysisControlChange,
  processingLabel,
  processingComplete,
  isProcessing,
  runAnalysis,
  visibleOverlayPoints,
  nfiqScore,
  decodedStatus,
  processingLog,
}) {
  const processedStyle = {
    filter: `brightness(${1 + analysisControls.brightness / 100}) contrast(${1 + analysisControls.contrast / 100})`,
  }

  return (
    <div className="page-stack">
      <div className="two-column-grid analysis-top-grid">
        <UploadPanel
          title="Upload Fingerprint Image"
          description="Load a fingerprint image into the prototype workspace and stage the same sequence used by the refactored FpMV-style analysis pipeline."
          inputLabel="Select evidence image"
          helperText={`Supported formats: ${supportedFormats.join(', ')}`}
          selectedFile={uploadedFile}
          onFileChange={handleFileUpload}
        />

        {isRawFile ? (
          <section className="panel-card compact-card">
            <div className="section-heading">
              <div>
                <p className="eyebrow">RAW handling</p>
                <h3>RAW Dimension Prompt</h3>
              </div>
              <span className="badge badge--outline">Active</span>
            </div>
            <p className="muted-copy">{analysisMock.rawPrompt.helper}</p>
            <div className="form-grid">
              <label>
                <span>Width</span>
                <input
                  type="number"
                  value={rawDimensions.width}
                  onChange={(event) => handleRawDimensionChange('width', event.target.value)}
                />
              </label>
              <label>
                <span>Height</span>
                <input
                  type="number"
                  value={rawDimensions.height}
                  onChange={(event) => handleRawDimensionChange('height', event.target.value)}
                />
              </label>
            </div>
          </section>
        ) : (
          <section className="panel-card compact-card panel-card--inactive">
            <div className="section-heading">
              <div>
                <p className="eyebrow">RAW handling</p>
                <h3>RAW Dimension Prompt</h3>
              </div>
              <span className="badge badge--outline">Inactive</span>
            </div>
            <p className="muted-copy">
              RAW dimensions become editable only when a `.raw` image is uploaded. Current file type:
              {' '}
              {fileType}
            </p>
          </section>
        )}
      </div>

      <section className="preview-comparison-grid">
        <ImagePreview
          title={analysisMock.previewPanels[0].title}
          imageSrc={previewUrl}
          alt={uploadedFilename}
          caption={analysisMock.previewPanels[0].caption}
          metadata={[
            { label: 'Source format', value: sourceFormat },
            { label: 'Filename', value: uploadedFilename },
          ]}
          placeholderPattern={analysisMock.previewPanels[0].pattern}
          variant="original"
        />
        <ImagePreview
          title={analysisMock.previewPanels[1].title}
          caption={analysisMock.previewPanels[1].caption}
          metadata={[
            { label: 'Decode / convert', value: decodedStatus },
            { label: 'Display profile', value: 'Brightness + contrast active' },
          ]}
          placeholderPattern={analysisMock.previewPanels[1].pattern}
          variant="processed"
          visualStyle={processedStyle}
        />
        <ImagePreview
          title={analysisMock.previewPanels[2].title}
          caption={analysisMock.previewPanels[2].caption}
          metadata={[
            { label: 'Overlay opacity', value: `${analysisControls.overlayOpacity}%` },
            { label: 'Visible points', value: `${visibleOverlayPoints.length}` },
          ]}
          placeholderPattern={analysisMock.previewPanels[2].pattern}
          points={visibleOverlayPoints}
          variant="overlay"
          overlayOpacity={analysisControls.overlayOpacity}
        />
      </section>

      <section className="metrics-grid">
        <MetricCard
          label="NFIQ score"
          value={processingComplete ? nfiqScore : '--'}
          detail="Prototype display for nfiq.exe output"
          tone="info"
        />
        <MetricCard
          label="Minutiae count"
          value={visibleOverlayPoints.length}
          detail="Visible overlay points under current threshold"
          tone="good"
        />
        <MetricCard
          label="Image dimensions"
          value={imageDimensions}
          detail="Derived from upload or RAW dimensions"
          tone="default"
        />
        <MetricCard
          label="Processing status"
          value={processingComplete ? 'Complete' : processingLabel}
          detail="Prototype sequence only until backend is connected"
          tone={processingComplete ? 'success' : 'info'}
        />
      </section>

      <div className="two-column-grid">
        <section className="panel-card compact-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Execution</p>
              <h3>Prototype Analysis Runner</h3>
            </div>
          </div>
          <div className="action-row">
            <button
              type="button"
              className="primary-button"
              onClick={runAnalysis}
              disabled={isProcessing || !uploadedFile}
            >
              {isProcessing ? 'Analysis Running...' : 'Run Analysis'}
            </button>
            <span className="helper-badge">{processingComplete ? 'Prototype complete / Backend pending' : processingLabel}</span>
          </div>
          {!uploadedFile ? (
            <p className="helper-text">Upload an image before running analysis.</p>
          ) : null}
          <div className="processing-timeline">
            {['Decoding / converting', 'Running mindtct.exe', 'Running nfiq.exe', 'Analysis ready'].map((step) => (
              <div
                key={step}
                className={`processing-step ${
                  processingLabel === step || (processingComplete && step === 'Analysis ready') ? 'is-active' : ''
                }`}
              >
                <span className="processing-step__dot"></span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="panel-card compact-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Display controls</p>
              <h3>Prototype Analysis Controls</h3>
            </div>
          </div>
          <div className="control-stack">
            <label className="control-row">
              <span>Brightness</span>
              <input
                type="range"
                min="-100"
                max="100"
                value={analysisControls.brightness}
                onChange={(event) => handleAnalysisControlChange('brightness', Number(event.target.value))}
              />
              <strong>{analysisControls.brightness}</strong>
            </label>
            <label className="control-row">
              <span>Contrast</span>
              <input
                type="range"
                min="-100"
                max="100"
                value={analysisControls.contrast}
                onChange={(event) => handleAnalysisControlChange('contrast', Number(event.target.value))}
              />
              <strong>{analysisControls.contrast}</strong>
            </label>
            <label className="control-row">
              <span>Overlay opacity</span>
              <input
                type="range"
                min="0"
                max="100"
                value={analysisControls.overlayOpacity}
                onChange={(event) => handleAnalysisControlChange('overlayOpacity', Number(event.target.value))}
              />
              <strong>{analysisControls.overlayOpacity}%</strong>
            </label>
            <label className="control-row">
              <span>Minutiae quality threshold</span>
              <input
                type="range"
                min="0"
                max="100"
                value={analysisControls.qualityThreshold}
                onChange={(event) => handleAnalysisControlChange('qualityThreshold', Number(event.target.value))}
              />
              <strong>{analysisControls.qualityThreshold}%</strong>
            </label>
          </div>
        </section>
      </div>

      <section className="panel-card compact-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Processing</p>
            <h3>Processing Log</h3>
          </div>
          <span className="badge badge--outline">Prototype trace</span>
        </div>
        <div className="log-list">
          {[
            'Image loaded',
            'Format detected',
            'Decode/convert check',
            'mindtct.exe extraction',
            'nfiq.exe quality scoring',
            'Output package prepared',
          ].map((prefix) => {
            const entry = processingLog.find((line) => line.startsWith(prefix))
            return (
              <div key={prefix} className={`log-item ${entry ? 'is-complete' : ''}`}>
                <span className="log-item__dot"></span>
                <span>{entry ?? `${prefix}: pending`}</span>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default FingerprintAnalysis
