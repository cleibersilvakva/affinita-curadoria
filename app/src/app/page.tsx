'use client'

import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import {
  Sparkles,
  Upload,
  Wand2,
  ShoppingBag,
  Star,
  ChevronRight,
  ArrowRight,
} from 'lucide-react'

// ── Dados estáticos ──────────────────────────────────────────────
const FEATURES = [
  {
    icon: <Upload size={28} color="#C9A96E" />,
    title: 'Envie seus objetos',
    description:
      'Fotografe até 3 peças que você já tem e, se quiser, o espaço onde será usado.',
  },
  {
    icon: <Wand2 size={28} color="#C9A96E" />,
    title: 'A IA compõe por você',
    description:
      'Nossa IA analisa cada detalhe visual e gera uma composição fiel, sofisticada e coerente com seu estilo.',
  },
  {
    icon: <ShoppingBag size={28} color="#C9A96E" />,
    title: 'Descubra produtos curados',
    description:
      'Receba sugestões de produtos complementares premium, compatíveis com a estética da sua composição.',
  },
]

const STYLES = [
  { key: 'romantico',   label: 'Romântico',   emoji: '🌸' },
  { key: 'provencal',   label: 'Provençal',   emoji: '🌿' },
  { key: 'moderno',     label: 'Moderno',      emoji: '◆' },
  { key: 'rustico',     label: 'Rústico',      emoji: '🍂' },
  { key: 'minimalista', label: 'Minimalista', emoji: '○' },
]

const OCCASIONS = [
  'Jantar a Dois',
  'Chá da Tarde',
  'Aniversário',
  'Natal',
  'Casamento',
  'Mini Casamento',
]

const TESTIMONIALS = [
  {
    name: 'Beatriz M.',
    text: 'Usei para o casamento e ficou lindo! A composição respeitou cada detalhe das peças da minha avó.',
    stars: 5,
  },
  {
    name: 'Camila R.',
    text: 'O moodboard do meu chá de bebê ficou incrível. Economizei horas de pesquisa.',
    stars: 5,
  },
  {
    name: 'Fernanda L.',
    text: 'Comprei pelo link de produto sugerido e o resultado ficou idêntico ao da simulação!',
    stars: 5,
  },
]

// ── Componentes internos ─────────────────────────────────────────
function StarRating({ count }: { count: number }) {
  return (
    <div style={{ display: 'flex', gap: '2px' }}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} color="#C9A96E" fill="#C9A96E" />
      ))}
    </div>
  )
}

// ── Página ───────────────────────────────────────────────────────
export default function LandingPage() {
  return (
    <>
      <Header />
      <main>
        {/* ══ HERO ════════════════════════════════════════════════ */}
        <section
          style={{
            minHeight: '100dvh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '120px 24px 80px',
            background: 'linear-gradient(160deg, #faf8f3 0%, #fdf9f0 45%, #f2d5cb 100%)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Orbs decorativos */}
          <div
            aria-hidden
            style={{
              position: 'absolute',
              width: '500px',
              height: '500px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(201,169,110,0.12) 0%, transparent 70%)',
              top: '-100px',
              right: '-100px',
              pointerEvents: 'none',
            }}
          />
          <div
            aria-hidden
            style={{
              position: 'absolute',
              width: '400px',
              height: '400px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(232,196,184,0.15) 0%, transparent 70%)',
              bottom: '-80px',
              left: '-80px',
              pointerEvents: 'none',
            }}
          />

          <div style={{ maxWidth: '720px', position: 'relative', zIndex: 1 }}>
            {/* Pill badge */}
            <div
              className="badge badge-gold animate-fade-in-up"
              style={{ marginBottom: '24px', display: 'inline-flex' }}
            >
              <Sparkles size={13} />
              Simulação com IA · 2 grátis sem cadastro
            </div>

            <h1
              className="animate-fade-in-up delay-100"
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(2.25rem, 6vw, 4rem)',
                fontWeight: 600,
                lineHeight: 1.15,
                color: '#2C2416',
                marginBottom: '20px',
                letterSpacing: '-0.02em',
              }}
            >
              Simule a mesa dos seus{' '}
              <span style={{ fontStyle: 'italic', color: '#C9A96E' }}>sonhos</span>
            </h1>

            <p
              className="animate-fade-in-up delay-200"
              style={{
                fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
                color: '#574639',
                lineHeight: 1.7,
                marginBottom: '40px',
                maxWidth: '560px',
                marginInline: 'auto',
              }}
            >
              Envie fotos dos seus objetos e receba uma composição visual
              sofisticada gerada por IA — com sugestões de produtos para
              celebrar com beleza.
            </p>

            <div
              className="animate-fade-in-up delay-300"
              style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}
            >
              <Link href="/app" className="btn btn-primary btn-lg" id="hero-cta-primary">
                <Sparkles size={18} />
                Simular agora — é grátis
              </Link>
              <Link href="/pricing" className="btn btn-secondary btn-lg" id="hero-cta-plans">
                Ver planos
              </Link>
            </div>

            <p
              className="animate-fade-in-up delay-400 text-muted"
              style={{ marginTop: '20px', fontSize: '0.85rem' }}
            >
              ✨ 2 simulações grátis sem cadastro · Login com Google
            </p>
          </div>

          {/* Mock visual hero */}
          <div
            className="animate-fade-in-up delay-500"
            style={{
              marginTop: '64px',
              position: 'relative',
              zIndex: 1,
              maxWidth: '860px',
              width: '100%',
            }}
          >
            <div
              className="card"
              style={{
                padding: '24px',
                background: 'rgba(255,255,255,0.7)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(237, 228, 206, 0.8)',
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '12px',
                  aspectRatio: '16/7',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  background: 'linear-gradient(135deg, #f5f0e4 0%, #ede4ce 50%, #e0d4b4 100%)',
                  alignItems: 'center',
                  justifyItems: 'center',
                }}
              >
                {/* Placeholder para imagem hero — será substituída por screenshot real */}
                <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px' }}>
                  <Sparkles size={40} color="#C9A96E" style={{ marginBottom: '12px' }} />
                  <p style={{ fontFamily: 'Playfair Display, serif', color: '#8B6914', fontSize: '1.1rem', fontStyle: 'italic' }}>
                    Suas composições aparecem aqui
                  </p>
                  <p className="text-muted" style={{ fontSize: '0.85rem', marginTop: '8px' }}>
                    Fotorrealista · Moodboard · Curadoria de produtos
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══ COMO FUNCIONA ══════════════════════════════════════ */}
        <section className="section" style={{ background: 'white' }}>
          <div className="container">
            <div className="text-center" style={{ marginBottom: '56px' }}>
              <p className="text-muted" style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.8rem', marginBottom: '12px' }}>
                Como funciona
              </p>
              <h2 style={{ fontFamily: 'Playfair Display, serif' }}>
                Três passos para sua{' '}
                <span className="italic-display">composição ideal</span>
              </h2>
              <div className="divider" />
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '32px',
              }}
            >
              {FEATURES.map((f, i) => (
                <div
                  key={i}
                  className="card-ivory"
                  style={{
                    borderRadius: '16px',
                    position: 'relative',
                    paddingTop: '32px',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: '-16px',
                      left: '24px',
                      width: '48px',
                      height: '48px',
                      background: 'white',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 16px rgba(44, 36, 22, 0.1)',
                      border: '1px solid #EDE4CE',
                    }}
                  >
                    {f.icon}
                  </div>
                  <span
                    style={{
                      position: 'absolute',
                      top: '-10px',
                      right: '20px',
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '3rem',
                      color: 'rgba(201, 169, 110, 0.15)',
                      fontWeight: 700,
                      lineHeight: 1,
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '10px', fontFamily: 'DM Sans, sans-serif', fontWeight: 600 }}>
                    {f.title}
                  </h3>
                  <p className="text-muted" style={{ fontSize: '0.9375rem', lineHeight: 1.65 }}>
                    {f.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ ESTILOS ════════════════════════════════════════════ */}
        <section className="section" style={{ background: '#FAF8F3' }}>
          <div className="container">
            <div className="text-center" style={{ marginBottom: '48px' }}>
              <p className="text-muted" style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.8rem', marginBottom: '12px' }}>
                Estilos disponíveis
              </p>
              <h2 style={{ fontFamily: 'Playfair Display, serif' }}>
                Qual é o seu{' '}
                <span className="italic-display">estilo?</span>
              </h2>
              <div className="divider" />
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                justifyContent: 'center',
                marginBottom: '48px',
              }}
            >
              {STYLES.map((s) => (
                <Link
                  key={s.key}
                  href={`/app?style=${s.key}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 24px',
                    background: 'white',
                    border: '1.5px solid #EDE4CE',
                    borderRadius: '9999px',
                    fontWeight: 500,
                    color: '#2C2416',
                    fontSize: '0.9375rem',
                    transition: 'all 0.2s ease',
                    textDecoration: 'none',
                    boxShadow: '0 2px 8px rgba(44,36,22,0.06)',
                  }}
                >
                  <span>{s.emoji}</span>
                  {s.label}
                </Link>
              ))}
            </div>

            {/* Ocasiões */}
            <div className="text-center" style={{ marginBottom: '16px' }}>
              <p className="text-muted" style={{ fontSize: '0.875rem' }}>Perfeito para:</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
              {OCCASIONS.map((o) => (
                <span key={o} className="badge badge-gold">{o}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ══ TESTIMONIALS ═══════════════════════════════════════ */}
        <section className="section" style={{ background: 'white' }}>
          <div className="container">
            <div className="text-center" style={{ marginBottom: '48px' }}>
              <p className="text-muted" style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.8rem', marginBottom: '12px' }}>
                Quem já celebrou
              </p>
              <h2 style={{ fontFamily: 'Playfair Display, serif' }}>
                Histórias que nos{' '}
                <span className="italic-display">inspiram</span>
              </h2>
              <div className="divider" />
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '24px',
              }}
            >
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="card" style={{ padding: '28px' }}>
                  <StarRating count={t.stars} />
                  <p
                    style={{
                      fontFamily: 'Playfair Display, serif',
                      fontStyle: 'italic',
                      fontSize: '1rem',
                      color: '#3D3128',
                      lineHeight: 1.65,
                      margin: '16px 0',
                    }}
                  >
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #C9A96E, #E8D4A8)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 600,
                        fontSize: '0.875rem',
                      }}
                    >
                      {t.name[0]}
                    </div>
                    <span style={{ fontWeight: 500, fontSize: '0.9rem', color: '#2C2416' }}>{t.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ CTA FINAL ══════════════════════════════════════════ */}
        <section
          style={{
            padding: '80px 24px',
            background: 'linear-gradient(135deg, #2C2416 0%, #3d3128 100%)',
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div
              style={{
                width: '60px',
                height: '2px',
                background: 'linear-gradient(90deg, #C9A96E, #E8D4A8)',
                borderRadius: '9999px',
                margin: '0 auto 32px',
              }}
            />
            <h2
              style={{
                fontFamily: 'Playfair Display, serif',
                color: '#FAF8F3',
                fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                marginBottom: '16px',
                lineHeight: 1.2,
              }}
            >
              Celebrar é um{' '}
              <span style={{ color: '#C9A96E', fontStyle: 'italic' }}>ato de amor</span>
            </h2>
            <p style={{ color: '#A8947C', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.7 }}>
              Comece grátis agora. Nenhum cartão necessário.
            </p>
            <Link href="/app" className="btn btn-primary btn-lg" id="footer-cta">
              <Sparkles size={18} />
              Criar minha composição
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
