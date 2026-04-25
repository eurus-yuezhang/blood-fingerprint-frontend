function UploadPanel({
  title,
  description,
  inputLabel,
  helperText,
  selectedFile,
  onFileChange,
}) {
  return (
    <section className="panel-card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Acquisition</p>
          <h3>{title}</h3>
        </div>
      </div>
      <p className="muted-copy">{description}</p>

      <label className="upload-zone">
        <input
          type="file"
          accept=".bmp,.gif,.jpg,.jpeg,.png,.raw,.tif,.tiff,.wsq"
          onChange={onFileChange}
        />
        <span className="upload-zone__label">{inputLabel}</span>
        <strong>{selectedFile?.name ?? 'No file selected'}</strong>
        <small>{helperText}</small>
      </label>
    </section>
  )
}

export default UploadPanel
