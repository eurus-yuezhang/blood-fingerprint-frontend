import { useEffect, useMemo, useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Home from './pages/Home'
import FingerprintAnalysis from './pages/FingerprintAnalysis'
import MinutiaeExplorer from './pages/MinutiaeExplorer'
import OutputReview from './pages/OutputReview'
import { analysisMock, reviewArtifacts } from './data/mockData'

const pageMeta = {
  overview: {
    title: 'Program Overview',
    subtitle:
      'Forensic interface prototype centered on the refactored FpMV-style fingerprint analysis workflow.',
    badge: 'Prototype Mode',
  },
  analysis: {
    title: 'Fingerprint Analysis',
    subtitle:
      'Stage supported image formats, prototype RAW conversion inputs, and review processing-ready evidence panels.',
    badge: 'Analysis Module',
  },
  explorer: {
    title: 'Minutiae Explorer',
    subtitle:
      'Inspect parsed minutiae points, filter ridge features, and export visible table results in prototype mode.',
    badge: 'Explorer Module',
  },
  review: {
    title: 'Output Review',
    subtitle:
      'Summarize case artifacts, decoded outputs, minutiae results, and export placeholders for review.',
    badge: 'Review Module',
  },
}

const initialAnalysisControls = {
  brightness: analysisMock.controls.brightness,
  contrast: analysisMock.controls.contrast,
  overlayOpacity: analysisMock.controls.overlayOpacity,
  qualityThreshold: analysisMock.controls.qualityThreshold,
}

const initialExplorerFilters = {
  qualityThreshold: 30,
  showRidgeEndings: true,
  showBifurcations: true,
}

const wait = (ms) => new Promise((resolve) => {
  window.setTimeout(resolve, ms)
})

function getExtension(filename) {
  const ext = filename.split('.').pop()
  return ext ? ext.toLowerCase() : ''
}

function getBaseName(filename) {
  return filename.replace(/\.[^/.]+$/, '')
}

function toFileType(extension) {
  return extension ? extension.toUpperCase() : 'Unknown'
}

function formatDecodedStatus(extension) {
  if (extension === 'wsq') return 'Prototype decode required via dwsq.exe'
  if (extension === 'raw') return 'Prototype RAW dimensions required before PNG conversion'
  if (extension) return `No decode required for ${extension.toUpperCase()}`
  return analysisMock.decodedStatus
}

function typeMatches(pointType, showRidgeEndings, showBifurcations) {
  if (pointType === 'Ridge ending') return showRidgeEndings
  if (pointType === 'Bifurcation') return showBifurcations
  return true
}

function filterMinutiae(points, thresholdPercent, showRidgeEndings = true, showBifurcations = true) {
  const threshold = thresholdPercent / 100

  return points.filter(
    (point) =>
      point.quality >= threshold &&
      typeMatches(point.type, showRidgeEndings, showBifurcations),
  )
}

function downloadTextFile(filename, content) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

function App() {
  const [activePage, setActivePage] = useState('overview')
  const [uploadedFile, setUploadedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [imageDimensions, setImageDimensions] = useState(analysisMock.imageDimensions)
  const [rawDimensions, setRawDimensions] = useState({
    width: analysisMock.rawPrompt.width,
    height: analysisMock.rawPrompt.height,
  })
  const [analysisControls, setAnalysisControls] = useState(initialAnalysisControls)
  const [explorerFilters, setExplorerFilters] = useState(initialExplorerFilters)
  const [processingLabel, setProcessingLabel] = useState('Awaiting analysis')
  const [processingComplete, setProcessingComplete] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [nfiqScore, setNfiqScore] = useState('--')
  const [selectedArtifactId, setSelectedArtifactId] = useState(reviewArtifacts[0].id)
  const [notice, setNotice] = useState('')
  const [processingLog, setProcessingLog] = useState([])

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
      }
    }
  }, [previewUrl])

  useEffect(() => {
    if (!notice) return undefined

    const timeout = window.setTimeout(() => setNotice(''), 2400)
    return () => window.clearTimeout(timeout)
  }, [notice])

  const uploadedFilename = uploadedFile?.name ?? analysisMock.uploadedFilename
  const uploadedExtension = uploadedFile?.extension ?? getExtension(analysisMock.uploadedFilename)
  const fileType = toFileType(uploadedExtension)
  const sourceFormat = uploadedFile ? `${fileType} upload` : analysisMock.previewPanels[0].metadata[0].value
  const currentDecodedStatus = formatDecodedStatus(uploadedExtension)
  const isRawFile = uploadedExtension === 'raw'

  const visibleOverlayPoints = useMemo(
    () => filterMinutiae(analysisMock.minutiae, analysisControls.qualityThreshold),
    [analysisControls.qualityThreshold],
  )

  const visibleExplorerPoints = useMemo(
    () =>
      filterMinutiae(
        analysisMock.minutiae,
        explorerFilters.qualityThreshold,
        explorerFilters.showRidgeEndings,
        explorerFilters.showBifurcations,
      ),
    [explorerFilters],
  )

  const artifactItems = useMemo(() => {
    const baseName = getBaseName(uploadedFilename)

    return reviewArtifacts.map((artifact) => {
      if (artifact.id === 'a1') {
        return { ...artifact, filename: uploadedFilename }
      }

      if (artifact.id === 'a2') {
        return { ...artifact, filename: `${baseName}.png` }
      }

      if (artifact.id === 'a3') {
        return { ...artifact, filename: `${baseName}_iafis.min` }
      }

      if (artifact.id === 'a4') {
        return { ...artifact, filename: `${baseName}_nfiq.txt` }
      }

      return { ...artifact, filename: `${baseName}_export.txt` }
    })
  }, [uploadedFilename])

  const selectedArtifact = artifactItems.find((artifact) => artifact.id === selectedArtifactId) ?? artifactItems[0]

  const handleFileUpload = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl)
    }

    const nextPreviewUrl = URL.createObjectURL(file)
    const extension = getExtension(file.name)

    setUploadedFile({
      name: file.name,
      extension,
      type: file.type,
    })
    setPreviewUrl(nextPreviewUrl)
    setProcessingLabel('Awaiting analysis')
    setProcessingComplete(false)
    setIsProcessing(false)
    setNfiqScore('--')
    setSelectedArtifactId('a1')
    setProcessingLog([
      `Image loaded: ${file.name}`,
      `Format detected: ${extension ? extension.toUpperCase() : 'Unknown'}`,
    ])

    if (extension !== 'raw') {
      const img = new Image()
      img.onload = () => {
        setImageDimensions(`${img.width} x ${img.height}`)
      }
      img.src = nextPreviewUrl
    } else {
      setImageDimensions(`${rawDimensions.width} x ${rawDimensions.height}`)
    }

    setNotice(`Loaded ${file.name} into prototype workspace`)
  }

  const handleRawDimensionChange = (field, value) => {
    setRawDimensions((current) => {
      const next = { ...current, [field]: value }
      if (isRawFile) {
        setImageDimensions(`${next.width} x ${next.height}`)
      }
      return next
    })
  }

  const handleAnalysisControlChange = (field, value) => {
    setAnalysisControls((current) => ({ ...current, [field]: value }))
  }

  const handleExplorerFilterChange = (field, value) => {
    setExplorerFilters((current) => ({ ...current, [field]: value }))
  }

  const runAnalysis = async () => {
    if (isProcessing || !uploadedFile) return

    setIsProcessing(true)
    setProcessingComplete(false)
    setProcessingLog([
      `Image loaded: ${uploadedFilename}`,
      `Format detected: ${fileType}`,
      `Decode/convert check: ${currentDecodedStatus}`,
    ])

    const steps = [
      {
        label: 'Decoding / converting',
        log: `Decode/convert check: ${currentDecodedStatus}`,
      },
      {
        label: 'Running mindtct.exe',
        log: 'mindtct.exe extraction: prototype minutiae generation complete',
      },
      {
        label: 'Running nfiq.exe',
        log: 'nfiq.exe quality scoring: prototype score captured',
      },
      {
        label: 'Analysis ready',
        log: 'Output package prepared: processed image, .min, NFIQ result, export placeholder',
      },
    ]

    for (const step of steps) {
      setProcessingLabel(step.label)
      setProcessingLog((current) =>
        current.includes(step.log) ? current : [...current, step.log],
      )
      await wait(700)
    }

    setProcessingLabel('Complete')
    setProcessingComplete(true)
    setIsProcessing(false)
    setNfiqScore(analysisMock.nfiqScore)
    setNotice('Prototype analysis sequence completed')
  }

  const exportVisibleMinutiae = () => {
    const rows = visibleExplorerPoints
      .map(
        (point) =>
          `${point.index}\t${point.x}\t${point.y}\t${point.direction}\t${point.type}\t${point.quality.toFixed(3)}`,
      )
      .join('\n')

    const content = [
      `Source Image: ${uploadedFilename}`,
      'Visible Minutiae Export',
      'Index\tX\tY\tDirection\tType\tQuality',
      rows || 'No visible minutiae under current filters.',
    ].join('\n')

    downloadTextFile(`${getBaseName(uploadedFilename)}_visible_minutiae.txt`, content)
    setNotice('Visible minutiae TXT exported')
  }

  const exportCaseReport = () => {
    const content = [
      'Capstone Project 26 Group B',
      'Fingerprint Analysis Case Summary',
      `Case ID: ${analysisMock.caseId}`,
      `Uploaded Filename: ${uploadedFilename}`,
      `File Type: ${fileType}`,
      `Decoded Status: ${currentDecodedStatus}`,
      `Image Dimensions: ${imageDimensions}`,
      `Processing Status: ${processingComplete ? 'Complete' : processingLabel}`,
      `NFIQ Score: ${processingComplete ? nfiqScore : 'Pending'}`,
      `Visible Overlay Points: ${visibleOverlayPoints.length}`,
      `Visible Explorer Points: ${visibleExplorerPoints.length}`,
      'Backend Status: Prototype Mode / Backend Pending',
    ].join('\n')

    downloadTextFile(`${getBaseName(uploadedFilename)}_case_report.txt`, content)
    setNotice('Prototype case report exported')
  }

  const pageProps = {
    overview: {},
    analysis: {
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
      decodedStatus: currentDecodedStatus,
      processingLog,
    },
    explorer: {
      uploadedFilename,
      nfiqScore,
      explorerFilters,
      handleExplorerFilterChange,
      visibleExplorerPoints,
      exportVisibleMinutiae,
    },
    review: {
      uploadedFilename,
      fileType,
      decodedStatus: currentDecodedStatus,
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
    },
  }

  const pageMap = {
    overview: <Home />,
    analysis: <FingerprintAnalysis {...pageProps.analysis} />,
    explorer: <MinutiaeExplorer {...pageProps.explorer} />,
    review: <OutputReview {...pageProps.review} />,
  }

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <div className="app-content">
        <Header
          title={pageMeta[activePage].title}
          subtitle={pageMeta[activePage].subtitle}
          badge={pageMeta[activePage].badge}
        />
        {notice ? <div className="toast-banner">{notice}</div> : null}
        <main className="page-container">{pageMap[activePage]}</main>
      </div>
    </div>
  )
}

export default App
