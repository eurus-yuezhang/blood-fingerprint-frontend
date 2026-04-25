function FingerprintPlaceholder({
  pattern = 'plain',
  points = [],
  overlayOpacity = 100,
  visualStyle = {},
}) {
  const lines = {
    plain: [
      'M55,20 C28,54 26,112 60,168 C92,222 98,284 79,338',
      'M84,16 C58,51 56,113 92,170 C124,222 129,286 111,340',
      'M114,14 C88,50 88,111 123,169 C153,219 160,281 144,338',
      'M144,18 C121,56 121,117 154,171 C184,219 191,276 181,334',
      'M174,28 C153,67 154,123 183,176 C207,219 215,270 212,322',
      'M205,46 C190,87 192,136 215,183 C234,221 241,264 245,307',
      'M235,68 C226,106 230,149 247,191 C262,225 269,261 274,294',
      'M35,84 C63,63 99,58 137,70 C180,83 215,111 241,159',
      'M26,133 C63,110 110,103 153,118 C196,132 231,160 255,206',
      'M27,183 C70,163 121,157 168,172 C212,186 245,213 266,252',
      'M39,234 C82,221 134,221 183,237 C220,249 247,272 263,304',
    ],
    enhanced: [
      'M58,22 C30,60 29,121 63,179 C97,236 99,294 81,343',
      'M90,18 C62,57 62,121 97,180 C129,236 134,297 118,344',
      'M121,16 C93,57 94,119 128,178 C157,229 165,291 149,344',
      'M152,19 C126,62 128,122 159,180 C186,229 195,288 183,341',
      'M184,31 C161,76 164,130 190,183 C212,227 221,279 218,329',
      'M214,51 C198,94 202,142 223,189 C241,226 249,267 252,311',
      'M242,73 C233,111 238,153 253,192 C266,225 273,258 278,292',
      'M36,86 C66,63 106,58 147,71 C190,85 225,113 250,159',
      'M28,136 C68,110 117,105 163,119 C205,132 240,162 264,207',
      'M30,188 C73,166 128,160 176,174 C219,186 252,214 272,253',
      'M42,238 C87,222 142,221 189,237 C226,250 253,272 270,305',
    ],
    overlay: [
      'M58,22 C30,60 29,121 63,179 C97,236 99,294 81,343',
      'M90,18 C62,57 62,121 97,180 C129,236 134,297 118,344',
      'M121,16 C93,57 94,119 128,178 C157,229 165,291 149,344',
      'M152,19 C126,62 128,122 159,180 C186,229 195,288 183,341',
      'M184,31 C161,76 164,130 190,183 C212,227 221,279 218,329',
      'M214,51 C198,94 202,142 223,189 C241,226 249,267 252,311',
      'M242,73 C233,111 238,153 253,192 C266,225 273,258 278,292',
      'M36,86 C66,63 106,58 147,71 C190,85 225,113 250,159',
      'M28,136 C68,110 117,105 163,119 C205,132 240,162 264,207',
      'M30,188 C73,166 128,160 176,174 C219,186 252,214 272,253',
      'M42,238 C87,222 142,221 189,237 C226,250 253,272 270,305',
    ],
  }

  return (
    <div className={`fingerprint-placeholder fingerprint-placeholder--${pattern}`} style={visualStyle}>
      <svg viewBox="0 0 320 360" aria-hidden="true">
        {lines[pattern].map((path, index) => (
          <path key={`${pattern}-${index}`} d={path} />
        ))}
        {pattern === 'overlay'
          ? points.map((point) => (
              <g
                key={point.id}
                transform={`translate(${point.plotX}, ${point.plotY})`}
                style={{ opacity: overlayOpacity / 100 }}
              >
                {point.type === 'Bifurcation' ? (
                  <rect x="-4" y="-4" width="8" height="8" rx="1.4" className="fingerprint-point bif" />
                ) : (
                  <circle r="4" className="fingerprint-point rig" />
                )}
                <line
                  x1="0"
                  y1="0"
                  x2={point.vectorX}
                  y2={point.vectorY}
                  className="fingerprint-vector"
                />
              </g>
            ))
          : null}
      </svg>
    </div>
  )
}

function ImagePreview({
  title,
  imageSrc,
  alt,
  caption,
  variant = 'analysis',
  metadata = [],
  placeholderPattern = 'plain',
  points = [],
  visualStyle = {},
  overlayOpacity = 100,
}) {
  return (
    <section className="panel-card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Preview</p>
          <h3>{title}</h3>
        </div>
        <span className="badge badge--outline">{variant}</span>
      </div>

      <div className={`image-preview image-preview--${variant}`}>
        {imageSrc ? (
          <img src={imageSrc} alt={alt} style={visualStyle} />
        ) : (
          <FingerprintPlaceholder
            pattern={placeholderPattern}
            points={points}
            visualStyle={visualStyle}
            overlayOpacity={overlayOpacity}
          />
        )}
      </div>

      {caption ? <p className="image-caption">{caption}</p> : null}

      {metadata.length ? (
        <div className="meta-list">
          {metadata.map((item) => (
            <div key={item.label} className="meta-list__item">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  )
}

export default ImagePreview
