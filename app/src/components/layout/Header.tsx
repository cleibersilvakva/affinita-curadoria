'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useAuth } from '@/contexts/AuthContext'
import { Menu, X, Sparkles, User, LogOut, Settings } from 'lucide-react'

export default function Header() {
  const { user, userDoc, isAdmin, signInWithGoogle, signOut } = useAuth()
  const [scrolled,     setScrolled]     = useState(false)
  const [mobileOpen,   setMobileOpen]   = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'all 0.3s ease',
        background: scrolled
          ? 'rgba(250, 248, 243, 0.92)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(237, 228, 206, 0.8)' : 'none',
        boxShadow: scrolled ? '0 2px 20px rgba(44, 36, 22, 0.06)' : 'none',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 24px',
          height: '72px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Image
            src="/logo.png"
            alt="Affinitá Curadoria"
            width={44}
            height={44}
            style={{ borderRadius: '50%' }}
          />
          <div style={{ lineHeight: 1.1 }}>
            <span
              style={{
                display: 'block',
                fontFamily: 'Playfair Display, serif',
                fontWeight: 600,
                fontSize: '1.125rem',
                color: '#2C2416',
                letterSpacing: '-0.01em',
              }}
            >
              Affinitá
            </span>
            <span
              style={{
                display: 'block',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '0.65rem',
                color: '#7A6A52',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              Curadoria
            </span>
          </div>
        </Link>

        {/* Nav desktop */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2rem',
          }}
          className="hidden md:flex"
        >
          <Link href="/pricing" className="text-muted" style={{ fontSize: '0.9rem', fontWeight: 500, transition: 'color 0.2s' }}>
            Planos
          </Link>
          <Link href="/app" className="btn btn-primary btn-sm" id="header-cta">
            <Sparkles size={15} />
            Simular agora
          </Link>

          {user && !user.isAnonymous ? (
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '2px solid #C9A96E',
                  cursor: 'pointer',
                  background: '#F5F0E4',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                id="user-menu-button"
              >
                {userDoc?.avatarUrl ? (
                  <Image
                    src={userDoc.avatarUrl}
                    alt={userDoc.fullName}
                    width={38}
                    height={38}
                  />
                ) : (
                  <User size={18} color="#C9A96E" />
                )}
              </button>

              {userMenuOpen && (
                <div
                  className="card"
                  style={{
                    position: 'absolute',
                    top: '48px',
                    right: 0,
                    minWidth: '220px',
                    padding: '8px',
                    zIndex: 200,
                  }}
                  id="user-dropdown"
                >
                  {userDoc && (
                    <div style={{ padding: '12px 16px 8px', borderBottom: '1px solid #EDE4CE', marginBottom: '8px' }}>
                      <div style={{ fontWeight: 500, fontSize: '0.9rem', color: '#2C2416' }}>
                        {userDoc.fullName}
                      </div>
                      <div className="text-muted" style={{ fontSize: '0.8rem' }}>
                        {userDoc.freeCreditsRemaining} créditos restantes
                      </div>
                    </div>
                  )}
                  <Link
                    href="/dashboard"
                    className="btn btn-ghost"
                    style={{ width: '100%', justifyContent: 'flex-start', borderRadius: '8px' }}
                    onClick={() => setUserMenuOpen(false)}
                  >
                    <User size={16} /> Minha conta
                  </Link>
                  {isAdmin && (
                    <Link
                      href="/admin"
                      className="btn btn-ghost"
                      style={{ width: '100%', justifyContent: 'flex-start', borderRadius: '8px' }}
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <Settings size={16} /> Admin
                    </Link>
                  )}
                  <button
                    onClick={() => { signOut(); setUserMenuOpen(false) }}
                    className="btn btn-ghost"
                    style={{ width: '100%', justifyContent: 'flex-start', borderRadius: '8px', color: '#C44536' }}
                    id="sign-out-button"
                  >
                    <LogOut size={16} /> Sair
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={signInWithGoogle}
              className="btn btn-ghost btn-sm"
              id="header-sign-in"
            >
              Entrar
            </button>
          )}
        </nav>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: '8px' }}
          className="block md:hidden"
          id="mobile-menu-toggle"
          aria-label="Menu"
        >
          {mobileOpen ? <X size={24} color="#2C2416" /> : <Menu size={24} color="#2C2416" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="glass"
          style={{
            padding: '16px 24px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            borderTop: '1px solid rgba(237, 228, 206, 0.8)',
          }}
          id="mobile-menu"
        >
          <Link href="/pricing" onClick={() => setMobileOpen(false)} style={{ fontWeight: 500, color: '#3D3128', padding: '8px 0' }}>
            Planos
          </Link>
          <Link href="/app" onClick={() => setMobileOpen(false)} className="btn btn-primary" id="mobile-cta">
            <Sparkles size={16} /> Simular agora
          </Link>
          {user && !user.isAnonymous ? (
            <>
              <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="btn btn-secondary">
                Minha conta
              </Link>
              <button onClick={() => { signOut(); setMobileOpen(false) }} className="btn btn-ghost" style={{ color: '#C44536' }}>
                <LogOut size={16} /> Sair
              </button>
            </>
          ) : (
            <button onClick={() => { signInWithGoogle(); setMobileOpen(false) }} className="btn btn-secondary">
              Entrar com Google
            </button>
          )}
        </div>
      )}
    </header>
  )
}
