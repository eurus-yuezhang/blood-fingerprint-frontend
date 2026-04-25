export const supportedFormats = ['BMP', 'GIF', 'JPG', 'PNG', 'RAW', 'TIF', 'WSQ']

export const toolConnections = ['dwsq.exe', 'mindtct.exe', 'nfiq.exe']

export const expectedBackendResponse = [
  'processed_image',
  'nfiq_score',
  'minutiae_count',
  'minutiae_points',
  'output_files',
  'processing_log',
]

export const pipelineSteps = [
  {
    title: 'Upload Image',
    description: 'Open or drag fingerprint evidence in BMP, GIF, JPG, PNG, RAW, TIF, or WSQ format.',
  },
  {
    title: 'Decode / Convert',
    description: 'Decode WSQ with dwsq.exe or collect RAW width and height before PNG conversion.',
  },
  {
    title: 'Minutiae Detection',
    description: 'Run mindtct.exe and parse the generated minutiae file for interactive review.',
  },
  {
    title: 'NFIQ Quality Score',
    description: 'Score the analysis image using nfiq.exe and expose a review-friendly quality metric.',
  },
  {
    title: 'Review / Export',
    description: 'Inspect overlays, parsed point tables, and prepare TXT/report exports for later backend connection.',
  },
]

export const overviewStats = [
  { label: 'Backend mode', value: 'Pending', detail: 'Frontend uses prototype data only' },
  { label: 'Connected tools', value: '3', detail: 'dwsq.exe, mindtct.exe, nfiq.exe' },
  { label: 'Supported formats', value: '7', detail: 'BMP, GIF, JPG, PNG, RAW, TIF, WSQ' },
  { label: 'Primary workflow', value: 'Analysis', detail: 'No Anguli generation in final pipeline' },
]

export const systemContributions = [
  {
    group: 'Group A',
    detail:
      'Refactored FPMV-style fingerprint analysis workflow; NIST tool processing using dwsq.exe, mindtct.exe, and nfiq.exe.',
  },
  {
    group: 'Group B',
    detail:
      'React frontend prototype; forensic dashboard workflow; result visualisation and output review interface.',
  },
]

export const analysisMock = {
  caseId: 'GB-CASE-026-014',
  uploadedFilename: 'W_f1922_01.png',
  fileType: 'PNG',
  decodedStatus: 'Not required for PNG sample',
  processingStatus: 'Prototype processing sequence prepared',
  statusTone: 'info',
  nfiqScore: '2',
  minutiaeCount: '76',
  imageDimensions: '320 x 480',
  outputFiles: [
    'W_f1922_01.png',
    'W_f1922_01_iafis.min',
    'W_f1922_01_nfiq.txt',
    'W_f1922_01_export.txt',
  ],
  rawPrompt: {
    width: 320,
    height: 480,
    helper: 'Used only when RAW input is selected before conversion to PNG.',
  },
  previewPanels: [
    {
      id: 'original',
      title: 'Original Uploaded Image',
      caption: 'Fingerprint evidence intake view before conversion or enhancement.',
      pattern: 'plain',
      metadata: [
        { label: 'Source format', value: 'PNG upload' },
        { label: 'Input status', value: 'Loaded to workspace' },
      ],
    },
    {
      id: 'processed',
      title: 'Converted / Processed Image',
      caption: 'Analysis-ready frame after mock decode or conversion step.',
      pattern: 'enhanced',
      metadata: [
        { label: 'Decode / convert', value: 'Prepared for analysis' },
        { label: 'Display profile', value: 'Brightness + contrast enabled' },
      ],
    },
    {
      id: 'overlay',
      title: 'Minutiae Overlay',
      caption: 'Prototype overlay for ridge endings and bifurcations.',
      pattern: 'overlay',
      metadata: [
        { label: 'Overlay opacity', value: '82%' },
        { label: 'Threshold profile', value: 'Quality > 0.30' },
      ],
    },
  ],
  controls: {
    brightness: 14,
    contrast: 22,
    overlayOpacity: 82,
    qualityThreshold: 30,
  },
  minutiae: [
    {
      id: 'm1',
      index: 0,
      x: 28,
      y: 282,
      direction: 4.0,
      type: 'Bifurcation',
      quality: 0.183,
      plotX: 62,
      plotY: 232,
      vectorX: 8,
      vectorY: -9,
    },
    {
      id: 'm2',
      index: 8,
      x: 89,
      y: 90,
      direction: 22.0,
      type: 'Bifurcation',
      quality: 0.803,
      plotX: 122,
      plotY: 88,
      vectorX: 13,
      vectorY: -3,
    },
    {
      id: 'm3',
      index: 18,
      x: 120,
      y: 71,
      direction: 6.0,
      type: 'Bifurcation',
      quality: 0.698,
      plotX: 147,
      plotY: 76,
      vectorX: 7,
      vectorY: -11,
    },
    {
      id: 'm4',
      index: 24,
      x: 134,
      y: 167,
      direction: 22.0,
      type: 'Ridge ending',
      quality: 0.374,
      plotX: 164,
      plotY: 156,
      vectorX: 13,
      vectorY: -2,
    },
    {
      id: 'm5',
      index: 35,
      x: 170,
      y: 202,
      direction: 20.0,
      type: 'Ridge ending',
      quality: 0.66,
      plotX: 186,
      plotY: 188,
      vectorX: 12,
      vectorY: 1,
    },
    {
      id: 'm6',
      index: 47,
      x: 222,
      y: 422,
      direction: 25.0,
      type: 'Bifurcation',
      quality: 0.605,
      plotX: 235,
      plotY: 286,
      vectorX: 10,
      vectorY: 8,
    },
    {
      id: 'm7',
      index: 56,
      x: 248,
      y: 317,
      direction: 27.0,
      type: 'Bifurcation',
      quality: 0.696,
      plotX: 248,
      plotY: 246,
      vectorX: 8,
      vectorY: 10,
    },
    {
      id: 'm8',
      index: 72,
      x: 307,
      y: 325,
      direction: 23.0,
      type: 'Bifurcation',
      quality: 0.612,
      plotX: 272,
      plotY: 252,
      vectorX: 12,
      vectorY: 4,
    },
  ],
}

export const explorerFilters = {
  qualityThreshold: 0.3,
  showRidgeEndings: true,
  showBifurcations: true,
}

export const reviewArtifacts = [
  {
    id: 'a1',
    label: 'Original image',
    filename: 'W_f1922_01.png',
    detail: 'Uploaded evidence image kept as source reference.',
  },
  {
    id: 'a2',
    label: 'Converted PNG',
    filename: 'W_f1922_01.png',
    detail: 'Analysis-ready image after decode/convert stage.',
  },
  {
    id: 'a3',
    label: '.min file',
    filename: 'W_f1922_01_iafis.min',
    detail: 'Generated by mindtct.exe and parsed for minutiae review.',
  },
  {
    id: 'a4',
    label: 'NFIQ result',
    filename: 'W_f1922_01_nfiq.txt',
    detail: 'Prototype representation of stdout or captured quality score.',
  },
  {
    id: 'a5',
    label: 'Exported TXT report',
    filename: 'W_f1922_01_export.txt',
    detail: 'Placeholder for text export matching the desktop explorer workflow.',
  },
]
