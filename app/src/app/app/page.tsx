'use client'

import { useState, useCallback, useRef } from 'react'
import { useDropzone } from 'react-dropzone'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import { useAuth } from '@/contexts/AuthContext'
import {
  Sparkles,
  Upload,
  X,
  ChevronRight,
  ChevronLeft,
  Wand2,
  Image as ImageIcon,
  LayoutGrid,
  Loader2,
  Check,
  ShoppingBag,
  ExternalLink,
  Lock,
  ArrowRight,
} from 'lucide-react'
import type { DecorStyle, DecorOccasion, OutputMode } from '@/types/firestore'
import { STYLE_LABELS, OCCASION_LABELS, OUTPUT_MODE_LABELS } from '@/types/simulation'

// ── Tipos locais ─────────────────────────────────────────────────
type Step = 'upload' | 'configure' | 'processing' | 'result'

interface PreviewFile {
  id: string
  file: File
  preview: string
  type: 'object' | 'space'
}

// ── Dados de configuração ────────────────────────────────────────
const STYLES: { key: DecorStyle; emoji: string }[] = [
  { key: 'romantico',   emoji: '🌸' },
  { key: 'provencal',   emoji: '🌿' },
  { key: 'moderno',     emoji: '◆' },
  { key: 'rustico',     emoji: '🍂' },
  { key: 'minimalista', emoji: '○' },
]

const OCCASIONS: { key: DecorOccasion; emoji: string }[] = [
  { key: 'jantar_a_dois',  emoji: '🕯️' },
  { key: 'cha_da_tarde',   emoji: '☕' },
  { key: 'aniversario',    emoji: '🎂' },
  { key: 'natal',          emoji: '🎄' },
  { key: 'casamento',      emoji: '💍' },
  { key: 'mini_casamento', emoji: '🌹' },
]

// ── Produtos mock (até backend estar pronto) ─────────────────────
const MOCK_PRODUCTS = [
  {
    id: '1',
    title: 'Conjunto de Taças Cristal Bohemia',
    description: 'Taças de cristal lapidado com detalhes dourados, perfeitas para ocasiões especiais.',
    price: 'R$ 189 – R$ 320',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    source: 'Shopee',
    locked: false,
  },
  {
    id: '2',
    title: 'Porta-velas Dourado Martelado',
    description: 'Porta-velas artesanal em metal com acabamento dourado envelhecido.',
    price: 'R$ 95 – R$ 140',
    image: 'https://images.unsplash.com/photo-1608501821300-4f99e58bba77?w=400&h=400&fit=crop',
    source: 'Mercado Livre',
    locked: false,
  },
  {
    id: '3',
    title: 'Caminho de Mesa em Linho Natural',
    description: 'Caminho de mesa em linho orgânico com bordado floral sutil.',
    price: 'R$ 120 – R$ 180',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop',
    source: 'Shopee',
    locked: true,
  },
  {
    id: '4',
    title: 'Arranjo Floral Permanente Premium',
    description: 'Flores preservadas com acabamento natural, sem necessidade de água.',
    price: 'R$ 240 – R$ 380',
    image: 'https://images.unsplash.com/photo-1487530811015-780c4a74fae8?w=400&h=400&fit=crop',
    source: 'Amazon',
    locked: true,
  },
]

// ── Componente de upload de arquivo ──────────────────────────────
function FileDropZone({
  type,
  files,
  onAdd,
  onRemove,
  maxFiles,
}: {
  type: 'object' | 'space'
  files: PreviewFile[]
  onAdd: (f: PreviewFile[]) => void
  onRemove: (id: string) => void
  maxFiles: number
}) {
  const onDrop = useCallback(
    (accepted: File[]) => {
      const remaining = maxFiles - files.length
      const toAdd = accepted.slice(0, remaining).map((file) => ({
        id: Math.random().toString(36).slice(2),
        file,
        preview: URL.createObjectURL(file),
        type,
      }))
      onAdd(toAdd)
    },
    [files.length, maxFiles, onAdd, type]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    maxFiles: maxFiles - files.length,
    disabled: files.length >= maxFiles,
  })

  const isObject = type === 'object'
  const label    = isObject ? 'objetos' : 'espaço'
  const hint     = isObject
    ? 'Louças, velas, flores, tecidos…'
    : 'A mesa, bancada ou ambiente'

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
        <p style={{ fontWeight: 600, color: '#2C2416', fontSize: '0.9375rem' }}>
          Fotos de {label}
          <span style={{ color: '#C9A96E', marginLeft: '4px' }}>
            ({files.length}/{maxFiles})
          </span>
        </p>
        {!isObject && (
          <span className="badge badge-gold" style={{ fontSize: '0.7rem' }}>Opcional</span>
        )}
      </div>

      {/* Grid de previews */}
      {files.length > 0 && (
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
          {files.map((f) => (
            <div
              key={f.id}
              style={{
                position: 'relative',
                width: '88px',
                height: '88px',
                borderRadius: '10px',
                overflow: 'hidden',
                border: '2px solid #EDE4CE',
                flexShrink: 0,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={f.preview}
                alt=""
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <button
                onClick={() => onRemove(f.id)}
                style={{
                  position: 'absolute',
                  top: '4px',
                  right: '4px',
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  background: 'rgba(44,36,22,0.75)',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                }}
              >
                <X size={11} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Dropzone */}
      {files.length < maxFiles && (
        <div
          {...getRootProps()}
          style={{
            border: `2px dashed ${isDragActive ? '#C9A96E' : '#EDE4CE'}`,
            borderRadius: '12px',
            padding: '24px 16px',
            textAlign: 'center',
            cursor: 'pointer',
            background: isDragActive ? 'rgba(201,169,110,0.06)' : '#FEFEFE',
            transition: 'all 0.2s ease',
          }}
        >
          <input {...getInputProps()} />
          <Upload size={22} color={isDragActive ? '#C9A96E' : '#A8947C'} style={{ margin: '0 auto 8px' }} />
          <p style={{ fontSize: '0.875rem', color: '#574639', marginBottom: '4px' }}>
            {isDragActive ? 'Solte aqui!' : 'Arraste ou clique para selecionar'}
          </p>
          <p style={{ fontSize: '0.775rem', color: '#A8947C' }}>{hint}</p>
        </div>
      )}
    </div>
  )
}

// ── Componente principal ─────────────────────────────────────────
export default function SimulationPage() {
  const searchParams   = useSearchParams()
  const { user, userDoc, signInWithGoogle, signInAnon } = useAuth()

  // ── Estado do wizard
  const [step, setStep]   = useState<Step>('upload')
  const [progress, setProgress] = useState(0)

  // ── Uploads
  const [objectFiles, setObjectFiles] = useState<PreviewFile[]>([])
  const [spaceFiles,  setSpaceFiles]  = useState<PreviewFile[]>([])

  // ── Configuração
  const initialStyle = (searchParams.get('style') as DecorStyle) || 'romantico'
  const [style,      setStyle]      = useState<DecorStyle>(initialStyle)
  const [occasion,   setOccasion]   = useState<DecorOccasion>('jantar_a_dois')
  const [outputMode, setOutputMode] = useState<OutputMode>('photoreal')

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // ── Handlers de upload
  const handleAddObjects = useCallback((files: PreviewFile[]) => {
    setObjectFiles((prev) => [...prev, ...files].slice(0, 3))
  }, [])
  const handleAddSpace = useCallback((files: PreviewFile[]) => {
    setSpaceFiles(files.slice(0, 1))
  }, [])
  const handleRemoveObject = useCallback((id: string) => {
    setObjectFiles((prev) => prev.filter((f) => f.id !== id))
  }, [])
  const handleRemoveSpace = useCallback((id: string) => {
    setSpaceFiles((prev) => prev.filter((f) => f.id !== id))
  }, [])

  // ── Navegação do wizard
  const canProceedFromUpload = objectFiles.length >= 1

  const handleSubmit = () => {
    setStep('processing')
    setProgress(0)

    // Simula progresso (até API real estar integrada)
    let p = 0
    timerRef.current = setInterval(() => {
      p += Math.random() * 18
      if (p >= 100) {
        p = 100
        clearInterval(timerRef.current!)
        setTimeout(() => setStep('result'), 400)
      }
      setProgress(Math.min(p, 100))
    }, 400)
  }

  const handleReset = () => {
    setStep('upload')
    setProgress(0)
    setObjectFiles([])
    setSpaceFiles([])
  }

  // ── Créditos restantes (mock/real)
  const freeCredits    = userDoc?.freeCreditsRemaining ?? (user ? 3 : 2)
  const isPaidUser     = userDoc?.planCode !== 'free' && userDoc != null
  const hasCredits     = isPaidUser || freeCredits > 0

  // ── Render ─────────────────────────────────────────────────────
  return (
    <>
      <Header />
      <main
        style={{
          minHeight: '100dvh',
          background: 'linear-gradient(160deg, #faf8f3 0%, #fdf9f0 60%, #f2d5cb 100%)',
          paddingTop: '80px',
          paddingBottom: '64px',
        }}
      >
        <div style={{ maxWidth: '780px', margin: '0 auto', padding: '40px 20px 0' }}>

          {/* ── HEADER DO WIZARD ─────────────────────────────── */}
          {step !== 'processing' && step !== 'result' && (
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <div className="badge badge-gold animate-fade-in-up" style={{ marginBottom: '16px', display: 'inline-flex' }}>
                <Sparkles size={12} />
                {user ? `${freeCredits} crédito${freeCredits !== 1 ? 's' : ''} restante${freeCredits !== 1 ? 's' : ''}` : '2 simulações grátis sem login'}
              </div>
              <h1
                className="animate-fade-in-up delay-100"
                style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
                  fontWeight: 600,
                  color: '#2C2416',
                  lineHeight: 1.2,
                  marginBottom: '12px',
                }}
              >
                {step === 'upload' ? (
                  <>Envie seus <span style={{ fontStyle: 'italic', color: '#C9A96E' }}>objetos</span></>
                ) : (
                  <>Configure sua <span style={{ fontStyle: 'italic', color: '#C9A96E' }}>composição</span></>
                )}
              </h1>
              <p className="animate-fade-in-up delay-200 text-muted" style={{ fontSize: '1rem' }}>
                {step === 'upload'
                  ? 'Fotografe até 3 peças e, se quiser, o espaço onde será montada.'
                  : 'Escolha o estilo, a ocasião e como quer receber o resultado.'}
              </p>

              {/* Steps indicator */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '24px' }}>
                {(['upload', 'configure'] as Step[]).map((s, i) => (
                  <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        background: step === s ? 'linear-gradient(135deg, #C9A96E, #B8935A)' : step === 'configure' && s === 'upload' ? '#C9A96E' : '#EDE4CE',
                        color: step === s || (step === 'configure' && s === 'upload') ? 'white' : '#A8947C',
                        transition: 'all 0.3s',
                      }}
                    >
                      {step === 'configure' && s === 'upload' ? <Check size={14} /> : i + 1}
                    </div>
                    <span style={{ fontSize: '0.8rem', color: step === s ? '#2C2416' : '#A8947C', fontWeight: step === s ? 600 : 400 }}>
                      {s === 'upload' ? 'Fotos' : 'Configurar'}
                    </span>
                    {i < 1 && (
                      <div style={{ width: '32px', height: '1px', background: '#EDE4CE', margin: '0 4px' }} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══ STEP 1: UPLOAD ═══════════════════════════════════ */}
          {step === 'upload' && (
            <div className="card animate-fade-in-up delay-200" style={{ padding: '32px', borderRadius: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                <FileDropZone
                  type="object"
                  files={objectFiles}
                  onAdd={handleAddObjects}
                  onRemove={handleRemoveObject}
                  maxFiles={3}
                />
                <div style={{ borderTop: '1px solid #EDE4CE', paddingTop: '24px' }}>
                  <FileDropZone
                    type="space"
                    files={spaceFiles}
                    onAdd={handleAddSpace}
                    onRemove={handleRemoveSpace}
                    maxFiles={1}
                  />
                </div>
              </div>

              <div style={{ marginTop: '32px', display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  onClick={() => setStep('configure')}
                  disabled={!canProceedFromUpload}
                  className="btn btn-primary"
                  style={{ gap: '8px' }}
                >
                  Próximo passo
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}

          {/* ══ STEP 2: CONFIGURAR ═══════════════════════════════ */}
          {step === 'configure' && (
            <div className="animate-fade-in-up">
              {/* Estilo */}
              <div className="card" style={{ padding: '28px', borderRadius: '20px', marginBottom: '20px' }}>
                <h2 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '1rem', fontWeight: 600, color: '#2C2416', marginBottom: '18px' }}>
                  Estilo decorativo
                </h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {STYLES.map((s) => (
                    <button
                      key={s.key}
                      onClick={() => setStyle(s.key)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '10px 20px',
                        borderRadius: '9999px',
                        border: style === s.key ? '2px solid #C9A96E' : '1.5px solid #EDE4CE',
                        background: style === s.key ? 'linear-gradient(135deg, #fdf3e0, #f8e4a8)' : 'white',
                        color: style === s.key ? '#8B6914' : '#574639',
                        fontWeight: style === s.key ? 600 : 400,
                        fontSize: '0.9rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        boxShadow: style === s.key ? '0 2px 12px rgba(201,169,110,0.25)' : '0 1px 4px rgba(44,36,22,0.06)',
                      }}
                    >
                      <span>{s.emoji}</span>
                      {STYLE_LABELS[s.key]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ocasião */}
              <div className="card" style={{ padding: '28px', borderRadius: '20px', marginBottom: '20px' }}>
                <h2 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '1rem', fontWeight: 600, color: '#2C2416', marginBottom: '18px' }}>
                  Ocasião
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: '10px' }}>
                  {OCCASIONS.map((o) => (
                    <button
                      key={o.key}
                      onClick={() => setOccasion(o.key)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '14px 16px',
                        borderRadius: '12px',
                        border: occasion === o.key ? '2px solid #C9A96E' : '1.5px solid #EDE4CE',
                        background: occasion === o.key ? 'linear-gradient(135deg, #fdf3e0, #f8e4a8)' : 'white',
                        color: occasion === o.key ? '#8B6914' : '#574639',
                        fontWeight: occasion === o.key ? 600 : 400,
                        fontSize: '0.875rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        textAlign: 'left',
                        boxShadow: occasion === o.key ? '0 2px 12px rgba(201,169,110,0.2)' : '0 1px 4px rgba(44,36,22,0.06)',
                      }}
                    >
                      <span style={{ fontSize: '1.25rem' }}>{o.emoji}</span>
                      {OCCASION_LABELS[o.key]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Modo de output */}
              <div className="card" style={{ padding: '28px', borderRadius: '20px', marginBottom: '28px' }}>
                <h2 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '1rem', fontWeight: 600, color: '#2C2416', marginBottom: '18px' }}>
                  Tipo de resultado
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  {(['photoreal', 'moodboard'] as OutputMode[]).map((mode) => {
                    const Icon = mode === 'photoreal' ? ImageIcon : LayoutGrid
                    const desc = mode === 'photoreal'
                      ? 'Imagem realista da sua mesa montada'
                      : 'Painel de inspiração com texturas e cores'
                    return (
                      <button
                        key={mode}
                        onClick={() => setOutputMode(mode)}
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'flex-start',
                          gap: '10px',
                          padding: '20px',
                          borderRadius: '14px',
                          border: outputMode === mode ? '2px solid #C9A96E' : '1.5px solid #EDE4CE',
                          background: outputMode === mode ? 'linear-gradient(135deg, #fdf3e0, #f8e4a8)' : 'white',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          textAlign: 'left',
                          boxShadow: outputMode === mode ? '0 2px 12px rgba(201,169,110,0.25)' : '0 1px 4px rgba(44,36,22,0.06)',
                        }}
                      >
                        <Icon size={22} color={outputMode === mode ? '#C9A96E' : '#A8947C'} />
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.9375rem', color: outputMode === mode ? '#8B6914' : '#2C2416', marginBottom: '4px' }}>
                            {OUTPUT_MODE_LABELS[mode]}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: '#7A6A52', lineHeight: 1.4 }}>{desc}</div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Login CTA para anônimos */}
              {!user && (
                <div
                  style={{
                    background: 'linear-gradient(135deg, #fdf9f0, #fdf3e0)',
                    border: '1px solid #E8D4A8',
                    borderRadius: '14px',
                    padding: '20px',
                    marginBottom: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <p style={{ fontWeight: 600, color: '#2C2416', fontSize: '0.9375rem', marginBottom: '4px' }}>
                      ✨ Ganhe +1 crédito grátis
                    </p>
                    <p style={{ fontSize: '0.825rem', color: '#7A6A52' }}>
                      Entre com Google e receba 3 simulações gratuitas
                    </p>
                  </div>
                  <button
                    onClick={signInWithGoogle}
                    className="btn btn-primary btn-sm"
                  >
                    Entrar com Google
                  </button>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button
                  onClick={() => setStep('upload')}
                  className="btn btn-ghost"
                  style={{ gap: '6px' }}
                >
                  <ChevronLeft size={16} />
                  Voltar
                </button>
                <button
                  onClick={handleSubmit}
                  className="btn btn-primary btn-lg"
                  style={{ gap: '8px' }}
                >
                  <Wand2 size={18} />
                  Gerar composição
                </button>
              </div>
            </div>
          )}

          {/* ══ STEP 3: PROCESSANDO ══════════════════════════════ */}
          {step === 'processing' && (
            <div
              className="animate-fade-in"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '60vh',
                textAlign: 'center',
                padding: '40px 20px',
              }}
            >
              {/* Anel animado */}
              <div style={{ position: 'relative', marginBottom: '40px' }}>
                <div
                  style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(201,169,110,0.15), rgba(242,213,203,0.2))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                  }}
                >
                  <svg width="120" height="120" style={{ position: 'absolute', top: 0, left: 0, transform: 'rotate(-90deg)' }}>
                    <circle cx="60" cy="60" r="54" fill="none" stroke="#EDE4CE" strokeWidth="6" />
                    <circle
                      cx="60" cy="60" r="54"
                      fill="none"
                      stroke="#C9A96E"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 54}`}
                      strokeDashoffset={`${2 * Math.PI * 54 * (1 - progress / 100)}`}
                      style={{ transition: 'stroke-dashoffset 0.4s ease' }}
                    />
                  </svg>
                  <Sparkles size={36} color="#C9A96E" className="animate-float" />
                </div>
              </div>

              <h2
                style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)',
                  color: '#2C2416',
                  marginBottom: '12px',
                }}
              >
                Criando sua composição…
              </h2>
              <p className="text-muted" style={{ marginBottom: '8px', fontSize: '1rem' }}>
                Nossa IA está analisando seus objetos e gerando a cena ideal.
              </p>
              <p style={{ fontSize: '0.875rem', color: '#C9A96E', fontWeight: 500, marginBottom: '32px' }}>
                {Math.round(progress)}% concluído
              </p>

              {/* Steps de processo */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '320px', width: '100%' }}>
                {[
                  { label: 'Analisando imagens enviadas', threshold: 20 },
                  { label: 'Identificando paleta e texturas', threshold: 45 },
                  { label: 'Compondo a cena com IA', threshold: 70 },
                  { label: 'Selecionando produtos curados', threshold: 90 },
                ].map((s) => (
                  <div
                    key={s.label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 14px',
                      borderRadius: '10px',
                      background: progress >= s.threshold ? 'rgba(201,169,110,0.1)' : 'rgba(237,228,206,0.4)',
                      transition: 'all 0.4s ease',
                    }}
                  >
                    {progress >= s.threshold ? (
                      <Check size={16} color="#C9A96E" />
                    ) : (
                      <Loader2 size={16} color="#A8947C" className="animate-spin" />
                    )}
                    <span style={{ fontSize: '0.875rem', color: progress >= s.threshold ? '#574639' : '#A8947C' }}>
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══ STEP 4: RESULTADO ════════════════════════════════ */}
          {step === 'result' && (
            <div className="animate-fade-in">
              {/* Badge de sucesso */}
              <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <div className="badge badge-gold" style={{ marginBottom: '16px', display: 'inline-flex' }}>
                  <Sparkles size={12} />
                  Composição gerada com sucesso
                </div>
                <h1 style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                  color: '#2C2416',
                  fontWeight: 600,
                  marginBottom: '8px',
                }}>
                  Sua <span style={{ fontStyle: 'italic', color: '#C9A96E' }}>composição</span> está pronta
                </h1>
                <p className="text-muted">
                  Estilo {STYLE_LABELS[style]} · {OCCASION_LABELS[occasion]} · {OUTPUT_MODE_LABELS[outputMode]}
                </p>
              </div>

              {/* Imagem de resultado (mock) */}
              <div className="card" style={{ borderRadius: '20px', overflow: 'hidden', marginBottom: '24px' }}>
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '16/9',
                    background: 'linear-gradient(135deg, #f5f0e4 0%, #ede4ce 40%, #e8d4a8 70%, #f2d5cb 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '16px',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Orbs decorativos */}
                  <div style={{ position: 'absolute', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,169,110,0.2) 0%, transparent 70%)', top: '-50px', right: '-50px' }} />
                  <div style={{ position: 'absolute', width: '200px', height: '200px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(242,213,203,0.3) 0%, transparent 70%)', bottom: '-30px', left: '-30px' }} />

                  <Sparkles size={48} color="#C9A96E" className="animate-float" style={{ position: 'relative', zIndex: 1 }} />
                  <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                    <p style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.25rem', fontStyle: 'italic', color: '#8B6914', marginBottom: '8px' }}>
                      {STYLE_LABELS[style]} · {OCCASION_LABELS[occasion]}
                    </p>
                    <p style={{ fontSize: '0.875rem', color: '#A8947C' }}>
                      🎨 Imagem gerada pela IA aparecerá aqui quando o backend estiver conectado
                    </p>
                  </div>
                </div>

                {/* Ações */}
                <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #EDE4CE', flexWrap: 'wrap', gap: '10px' }}>
                  <div style={{ fontSize: '0.85rem', color: '#7A6A52' }}>
                    ✨ {OUTPUT_MODE_LABELS[outputMode]}
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="btn btn-secondary btn-sm">Baixar</button>
                    <button className="btn btn-primary btn-sm" style={{ gap: '6px' }}>
                      Compartilhar <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Produtos sugeridos */}
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                  <ShoppingBag size={20} color="#C9A96E" />
                  <h2 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '1.1rem', fontWeight: 600, color: '#2C2416' }}>
                    Produtos curados para esta composição
                  </h2>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
                  {MOCK_PRODUCTS.map((product) => (
                    <div
                      key={product.id}
                      className="card"
                      style={{
                        borderRadius: '14px',
                        overflow: 'hidden',
                        position: 'relative',
                        opacity: product.locked ? 0.7 : 1,
                      }}
                    >
                      {/* Imagem */}
                      <div style={{ position: 'relative', aspectRatio: '1', overflow: 'hidden' }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.image}
                          alt={product.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        {product.locked && (
                          <div
                            style={{
                              position: 'absolute', inset: 0,
                              background: 'rgba(44,36,22,0.5)',
                              backdropFilter: 'blur(6px)',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '8px',
                            }}
                          >
                            <Lock size={24} color="white" />
                            <span style={{ color: 'white', fontSize: '0.8rem', fontWeight: 500 }}>Assine para ver</span>
                          </div>
                        )}
                        <span
                          className="badge badge-gold"
                          style={{ position: 'absolute', top: '8px', left: '8px', fontSize: '0.65rem' }}
                        >
                          {product.source}
                        </span>
                      </div>

                      {/* Info */}
                      <div style={{ padding: '14px' }}>
                        <p style={{ fontWeight: 600, fontSize: '0.875rem', color: '#2C2416', marginBottom: '4px', lineHeight: 1.3 }}>
                          {product.title}
                        </p>
                        <p style={{ fontSize: '0.775rem', color: '#7A6A52', lineHeight: 1.4, marginBottom: '10px' }}>
                          {product.price}
                        </p>
                        {!product.locked ? (
                          <a
                            href="#"
                            className="btn btn-secondary btn-sm"
                            style={{ width: '100%', justifyContent: 'center', fontSize: '0.8rem', gap: '6px' }}
                          >
                            Ver produto <ExternalLink size={12} />
                          </a>
                        ) : (
                          <Link
                            href="/pricing"
                            className="btn btn-primary btn-sm"
                            style={{ width: '100%', justifyContent: 'center', fontSize: '0.8rem', gap: '6px' }}
                          >
                            <Lock size={12} /> Desbloquear
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA nova simulação */}
              <div
                style={{
                  background: 'linear-gradient(135deg, #2C2416 0%, #3d3128 100%)',
                  borderRadius: '20px',
                  padding: '32px',
                  textAlign: 'center',
                }}
              >
                <h2 style={{ fontFamily: 'Playfair Display, serif', color: '#FAF8F3', fontSize: '1.5rem', marginBottom: '8px' }}>
                  Gostou do resultado?
                </h2>
                <p style={{ color: '#A8947C', fontSize: '0.9375rem', marginBottom: '24px' }}>
                  {user
                    ? `Você tem ${freeCredits} crédito${freeCredits !== 1 ? 's' : ''} restante${freeCredits !== 1 ? 's' : ''}.`
                    : 'Entre e ganhe mais créditos gratuitos.'}
                </p>
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button onClick={handleReset} className="btn btn-secondary" style={{ color: '#E8D4A8', borderColor: 'rgba(201,169,110,0.4)' }}>
                    Nova simulação
                  </button>
                  {!user ? (
                    <button onClick={signInWithGoogle} className="btn btn-primary">
                      <Sparkles size={16} /> Entrar com Google
                    </button>
                  ) : (
                    <Link href="/pricing" className="btn btn-primary">
                      Ver planos <ArrowRight size={16} />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
