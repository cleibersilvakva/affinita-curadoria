import Link from 'next/link'
import Image from 'next/image'
import { Heart } from 'lucide-react'

/** SVG inline — lucide-react v1 removeu ícones de redes sociais */
function InstagramIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      style={{
        background: '#2C2416',
        color: '#C4B09A',
        padding: '64px 24px 32px',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Top */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '48px',
            marginBottom: '48px',
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <Image
                src="/logo.png"
                alt="Affinitá Curadoria"
                width={40}
                height={40}
                style={{ borderRadius: '50%', opacity: 0.9 }}
              />
              <div>
                <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', color: '#E8D4A8', fontWeight: 500 }}>
                  Affinitá Curadoria
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.7, color: '#A8947C', maxWidth: '240px' }}>
              Inspirações e composições visuais para celebrar com beleza. Porque celebrar é um ato de amor.
            </p>
            <a
              href="https://instagram.com/affinitacuradoria"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                marginTop: '16px',
                color: '#C9A96E',
                fontSize: '0.875rem',
                transition: 'color 0.2s',
              }}
            >
              <InstagramIcon size={16} />
              @affinitacuradoria
            </a>
          </div>

          {/* App */}
          <div>
            <h6 style={{ color: '#E8D4A8', fontFamily: 'Playfair Display, serif', marginBottom: '16px', fontWeight: 500 }}>
              Plataforma
            </h6>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { href: '/app',      label: 'Simular decoração' },
                { href: '/pricing',  label: 'Planos' },
                { href: '/dashboard', label: 'Minha conta' },
                { href: '/history',  label: 'Histórico' },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  style={{ color: '#A8947C', fontSize: '0.875rem', transition: 'color 0.2s' }}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Legal */}
          <div>
            <h6 style={{ color: '#E8D4A8', fontFamily: 'Playfair Display, serif', marginBottom: '16px', fontWeight: 500 }}>
              Legal
            </h6>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { href: '/termos',      label: 'Termos de Uso' },
                { href: '/privacidade', label: 'Política de Privacidade' },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  style={{ color: '#A8947C', fontSize: '0.875rem', transition: 'color 0.2s' }}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: '1px solid rgba(201, 169, 110, 0.15)', paddingTop: '24px', display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: '0.8rem', color: '#7A6A52' }}>
            © {currentYear} Affinitá Curadoria. Todos os direitos reservados.
          </p>
          <p style={{ fontSize: '0.8rem', color: '#7A6A52', display: 'flex', alignItems: 'center', gap: '4px' }}>
            Feito com <Heart size={13} color="#C9A96E" fill="#C9A96E" /> no Brasil
          </p>
        </div>
      </div>
    </footer>
  )
}
