// ─── Simulation domain types ─────────────────────────────────────

export interface UploadedFile {
  id: string
  file: File
  preview: string
  type: 'object' | 'space'
  uploadProgress: number
  storagePath?: string
}

export interface SimulationConfig {
  style: import('./firestore').DecorStyle
  occasion: import('./firestore').DecorOccasion
  outputMode: import('./firestore').OutputMode
  inputScope: import('./firestore').InputScope
}

export interface SimulationResult {
  jobId: string
  imageUrl: string
  thumbnailUrl: string
  products: ProductSuggestion[]
  isLocked: boolean
}

export interface ProductSuggestion {
  id: string
  title: string
  description: string
  imageUrl: string
  affiliateUrl: string
  source: import('./firestore').ProductSource
  priceBandMin: number
  priceBandMax: number
  matchReason: string
}

export interface JobStatusResponse {
  jobId: string
  status: import('./firestore').JobStatus
  resultLocked: boolean
  progress?: number
  errorMessage?: string
}

// ── Label maps ──────────────────────────────────────────────────
export const STYLE_LABELS: Record<import('./firestore').DecorStyle, string> = {
  romantico: 'Romântico',
  provencal: 'Provençal',
  moderno: 'Moderno',
  rustico: 'Rústico',
  minimalista: 'Minimalista',
}

export const OCCASION_LABELS: Record<import('./firestore').DecorOccasion, string> = {
  jantar_a_dois: 'Jantar a Dois',
  cha_da_tarde: 'Chá da Tarde',
  aniversario: 'Aniversário',
  natal: 'Natal',
  casamento: 'Casamento',
  mini_casamento: 'Mini Casamento',
}

export const OUTPUT_MODE_LABELS: Record<import('./firestore').OutputMode, string> = {
  photoreal: 'Fotorrealista',
  moodboard: 'Moodboard',
}
