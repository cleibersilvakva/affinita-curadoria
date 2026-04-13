import { Timestamp } from 'firebase/firestore'

// ─── User ────────────────────────────────────────────────────────
export type UserRole = 'user' | 'admin'
export type PlanCode = 'free' | 'essencial' | 'premium'

export interface UserDoc {
  email: string
  fullName: string
  avatarUrl: string
  role: UserRole
  createdAt: Timestamp
  planCode: PlanCode
  freeCreditsRemaining: number
  paidCreditsRemaining: number
  deletionRequestedAt: Timestamp | null
}

// ─── Settings ────────────────────────────────────────────────────
export interface SettingsDoc {
  anonymous_free_limit: number      // default: 2
  logged_free_limit: number         // default: 3
  max_uploads_per_job: number       // default: 4 (3 obj + 1 space)
  storage_ttl_hours: number         // default: 24
}

// ─── Plans ───────────────────────────────────────────────────────
export interface PlanDoc {
  code: PlanCode
  name: string
  monthlyPriceCents: number
  monthlyCredits: number
  extraStylesEnabled: boolean
  highResEnabled: boolean
  active: boolean
}

// ─── Subscriptions ───────────────────────────────────────────────
export type SubscriptionStatus = 'active' | 'canceled' | 'past_due' | 'trialing' | 'incomplete'

export interface SubscriptionDoc {
  userId: string
  stripeCustomerId: string
  stripeSubscriptionId: string
  planId: string
  status: SubscriptionStatus
  currentPeriodEnd: Timestamp
}

// ─── Anonymous Sessions ──────────────────────────────────────────
export interface AnonymousSessionDoc {
  fingerprintHash: string
  simulationsUsed: number
  createdAt: Timestamp
  expiresAt: Timestamp
}

// ─── Generation Jobs ─────────────────────────────────────────────
export type JobStatus = 'queued' | 'processing' | 'done' | 'failed'
export type OutputMode = 'photoreal' | 'moodboard'
export type InputScope = 'objects_only' | 'objects_and_space'

export type DecorStyle =
  | 'romantico'
  | 'provencal'
  | 'moderno'
  | 'rustico'
  | 'minimalista'

export type DecorOccasion =
  | 'jantar_a_dois'
  | 'cha_da_tarde'
  | 'aniversario'
  | 'natal'
  | 'casamento'
  | 'mini_casamento'

export interface GenerationJobDoc {
  userId: string | null
  anonymousSessionId: string | null
  status: JobStatus
  style: DecorStyle
  occasion: DecorOccasion
  outputMode: OutputMode
  inputScope: InputScope
  resultVisibilityLocked: boolean
  startedAt: Timestamp
  finishedAt: Timestamp | null
  errorCode: string | null
  errorMessageSafe: string | null
}

// ─── Job Assets ──────────────────────────────────────────────────
export type AssetType = 'object' | 'space'

export interface JobAssetDoc {
  storagePath: string
  assetType: AssetType
  mimeType: string
  width: number
  height: number
  expiresAt: Timestamp
}

// ─── Job Result ──────────────────────────────────────────────────
export interface JobResultDoc {
  imageStoragePath: string
  thumbnailStoragePath: string
  promptVersion: string
  modelVersion: string
  expiresAt: Timestamp
}

// ─── Catalog Products ────────────────────────────────────────────
export type ProductSource = 'shopee' | 'mercadolivre' | 'amazon'

export interface CatalogProductDoc {
  source: ProductSource
  title: string
  description: string
  category: string
  styleTags: DecorStyle[]
  occasionTags: DecorOccasion[]
  priceBandMin: number        // centavos BRL
  priceBandMax: number        // centavos BRL
  affiliateUrl: string
  imageUrl: string
  brand: string
  isActive: boolean
  curationScore: number       // 0–100
  premiumScore: number        // 0–100
}

// ─── Product Matches ─────────────────────────────────────────────
export interface JobMatchDoc {
  productId: string
  matchReason: string
  displayOrder: number
}

// ─── Affiliate Clicks ────────────────────────────────────────────
export interface AffiliateClickDoc {
  userId: string | null
  jobId: string
  productId: string
  clickedAt: Timestamp
}

// ─── Credit Ledger ───────────────────────────────────────────────
export type CreditEventType = 'grant' | 'debit' | 'refund' | 'bonus' | 'purchase'

export interface CreditLedgerDoc {
  userId: string
  eventType: CreditEventType
  amount: number
  referenceType: string
  referenceId: string
  createdAt: Timestamp
}

// ─── Usage Events ────────────────────────────────────────────────
export interface UsageEventDoc {
  userId: string | null
  anonymousSessionId: string | null
  eventName: string
  payload: Record<string, unknown>
  createdAt: Timestamp
}
