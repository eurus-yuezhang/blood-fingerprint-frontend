function MinutiaePlot({ points }) {
  return (
    <div className="plot-panel">
      <svg viewBox="0 0 320 320" aria-hidden="true">
        <defs>
          <pattern id="plot-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" className="plot-grid-line" />
          </pattern>
        </defs>
        <rect width="320" height="320" fill="url(#plot-grid)" className="plot-grid-base" />
        {points.map((point) => (
          <g key={point.id} transform={`translate(${point.plotX}, ${point.plotY})`}>
            {point.type === 'Bifurcation' ? (
              <rect x="-4" y="-4" width="8" height="8" rx="1.4" className="plot-point plot-point--bif" />
            ) : (
              <circle r="4" className="plot-point plot-point--rig" />
            )}
            <line x1="0" y1="0" x2={point.vectorX} y2={point.vectorY} className="plot-vector" />
          </g>
        ))}
      </svg>
    </div>
  )
}

function MinutiaeExplorer({
  uploadedFilename,
  nfiqScore,
  explorerFilters,
  handleExplorerFilterChange,
  visibleExplorerPoints,
  exportVisibleMinutiae,
}) {
  return (
    <div className="page-stack">
      <div className="two-column-grid">
        <section className="panel-card compact-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Filters</p>
              <h3>Explorer Controls</h3>
            </div>
            <button type="button" className="secondary-button" onClick={exportVisibleMinutiae}>
              Export TXT Placeholder
            </button>
          </div>
          <div className="control-stack">
            <label className="control-row">
              <span>Quality threshold</span>
              <input
                type="range"
                min="0"
                max="100"
                value={explorerFilters.qualityThreshold}
                onChange={(event) =>
                  handleExplorerFilterChange('qualityThreshold', Number(event.target.value))
                }
              />
              <strong>{explorerFilters.qualityThreshold}%</strong>
            </label>
          </div>
          <div className="check-grid">
            <label className="toggle-pill">
              <input
                type="checkbox"
                checked={explorerFilters.showRidgeEndings}
                onChange={(event) =>
                  handleExplorerFilterChange('showRidgeEndings', event.target.checked)
                }
              />
              <span>Show ridge endings</span>
            </label>
            <label className="toggle-pill">
              <input
                type="checkbox"
                checked={explorerFilters.showBifurcations}
                onChange={(event) =>
                  handleExplorerFilterChange('showBifurcations', event.target.checked)
                }
              />
              <span>Show bifurcations</span>
            </label>
          </div>
        </section>

        <section className="panel-card compact-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Summary</p>
              <h3>Visible Minutiae Snapshot</h3>
            </div>
          </div>
          <div className="meta-list single-column-meta">
            <div className="meta-list__item">
              <span>Image source</span>
              <strong>{uploadedFilename}</strong>
            </div>
            <div className="meta-list__item">
              <span>Visible parsed points</span>
              <strong>{visibleExplorerPoints.length}</strong>
            </div>
            <div className="meta-list__item">
              <span>NFIQ score</span>
              <strong>{nfiqScore === '--' ? 'Pending analysis run' : nfiqScore}</strong>
            </div>
          </div>
        </section>
      </div>

      <div className="two-column-grid explorer-grid">
        <section className="panel-card compact-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Parsed data</p>
              <h3>Minutiae Table</h3>
            </div>
            <span className="badge">{visibleExplorerPoints.length} visible</span>
          </div>
          <div className="table-shell">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Index</th>
                  <th>X</th>
                  <th>Y</th>
                  <th>Direction</th>
                  <th>Type</th>
                  <th>Quality</th>
                </tr>
              </thead>
              <tbody>
                {visibleExplorerPoints.map((point) => (
                  <tr key={point.id}>
                    <td>{point.index}</td>
                    <td>{point.x}</td>
                    <td>{point.y}</td>
                    <td>{point.direction}</td>
                    <td>{point.type}</td>
                    <td>{point.quality.toFixed(3)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel-card compact-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Visualization</p>
              <h3>2D Plot-Style Minutiae View</h3>
            </div>
          </div>
          <MinutiaePlot points={visibleExplorerPoints} />
        </section>
      </div>
    </div>
  )
}

export default MinutiaeExplorer
