import { useState } from 'react'
import './index.css'

const ORDER = {
  number: 'EL-29471',
  product: 'Elonga Starter Kit',
  includes: ['Elonga sensor bracelet', 'USB charging cable', 'Quick-start card'],
  price: '$99.00',
  shipping: 'Free',
  delivery: '3–5 business days',
  email: 'you@example.com',
}

const STEPS = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="3" y="2" width="16" height="18" rx="3" stroke="currentColor" strokeWidth="1.7"/>
        <path d="M7 7h8M7 11h8M7 15h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
      </svg>
    ),
    label: 'Check your email',
    body: 'Your order confirmation and tracking link are on their way to your inbox. Usually arrives in under 5 minutes.',
    cta: null,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="5" y="2" width="12" height="18" rx="3" stroke="currentColor" strokeWidth="1.7"/>
        <circle cx="11" cy="16" r="1.2" fill="currentColor"/>
        <path d="M8 6h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
      </svg>
    ),
    label: 'Download the Elonga app',
    body: 'Available on iOS & Android. Set up your profile before your device arrives so you can start your first scan on Day 1.',
    cta: { label: 'Get the app', href: 'https://elonga.com/app' },
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M4 12l4 4 10-9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Read the Getting Started guide',
    body: 'Learn the best time to scan, what each metric means, and how to get your baseline in the first 7 days.',
    cta: { label: 'Read the guide →', href: 'https://elonga.com/blog/getting-started' },
  },
]

const SHARE_TEXT = encodeURIComponent("Just ordered Elonga — a 3-minute morning HRV scan that tells you how recovered, stressed, and healthy you actually are before you feel it. Try it: https://elonga.com")
const SHARE_URL = encodeURIComponent('https://elonga.com')

function CopyLinkButton() {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText('https://elonga.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button className="social-btn" onClick={copy} style={{ flex: 1, minWidth: 0 }}>
      {copied ? (
        <>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 8l4 4 8-7" stroke="#1FE87F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          Copied!
        </>
      ) : (
        <>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="5" y="5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><path d="M11 5V4a1 1 0 00-1-1H4a1 1 0 00-1 1v6a1 1 0 001 1h1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          Copy link
        </>
      )}
    </button>
  )
}

export default function App() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--gray-light)' }}>

      {/* Nav */}
      <nav style={{
        background: '#fff',
        borderBottom: '1px solid var(--gray-mid)',
        padding: '0 24px',
        height: 60,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky', top: 0, zIndex: 10,
      }}>
        <a href="https://elonga.com" style={{ fontSize: 22, fontWeight: 800, color: 'var(--navy)', letterSpacing: '-0.04em' }}>
          elonga
        </a>
        <a href="https://elonga.com/en-us" style={{ fontSize: 13, color: 'var(--gray-muted)', fontWeight: 600 }}>
          elonga.com
        </a>
      </nav>

      <main style={{ maxWidth: 680, margin: '0 auto', padding: '48px 20px 80px' }}>

        {/* ── Confirmation hero ── */}
        <div className="fade-up" style={{ textAlign: 'center', marginBottom: 40 }}>
          {/* Animated check */}
          <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
            <div className="pulse-ring" style={{
              position: 'absolute', width: 72, height: 72, borderRadius: '50%',
              background: 'rgba(244,23,91,0.18)',
            }} />
            <div className="check-pop" style={{
              width: 64, height: 64, borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--pink), #9B1FE8)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 28px rgba(244,23,91,0.35)',
            }}>
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M6 14l6 6 10-10" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          <h1 className="fade-up delay-1" style={{ fontSize: 'clamp(28px, 5vw, 40px)', fontWeight: 800, color: 'var(--navy)', letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 12 }}>
            You're in. <span className="gradient-text">Elonga is on its way.</span>
          </h1>
          <p className="fade-up delay-2" style={{ fontSize: 16, color: 'var(--gray-muted)', lineHeight: 1.65, maxWidth: 440, margin: '0 auto' }}>
            Order <strong style={{ color: 'var(--navy)' }}>{ORDER.number}</strong> confirmed.
            A receipt and tracking link are heading to your inbox.
          </p>
        </div>

        {/* ── Order summary ── */}
        <div className="card fade-up delay-3" style={{ padding: '24px', marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <span style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--pink)' }}>Order summary</span>
            <span style={{ fontSize: 12, color: 'var(--gray-muted)', fontWeight: 600 }}>#{ORDER.number}</span>
          </div>

          {/* Product row */}
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', paddingBottom: 20, borderBottom: '1px solid var(--gray-mid)' }}>
            {/* Product image stand-in */}
            <div style={{
              width: 72, height: 72, borderRadius: 14,
              background: 'linear-gradient(135deg, rgba(244,23,91,0.08), rgba(155,31,232,0.08))',
              border: '1px solid rgba(244,23,91,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect x="8" y="13" width="16" height="9" rx="4.5" stroke="var(--pink)" strokeWidth="1.8"/>
                <path d="M12 13V11a4 4 0 018 0v2" stroke="var(--pink)" strokeWidth="1.8" strokeLinecap="round"/>
                <circle cx="16" cy="17.5" r="1.5" fill="var(--pink)"/>
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>{ORDER.product}</div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 3 }}>
                {ORDER.includes.map((item, i) => (
                  <li key={i} style={{ fontSize: 13, color: 'var(--gray-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--gray-mid)', display: 'inline-block', flexShrink: 0 }}/>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--navy)', flexShrink: 0 }}>{ORDER.price}</div>
          </div>

          {/* Delivery / totals */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 16 }}>
            {[
              { label: 'Shipping', value: ORDER.shipping },
              { label: 'Estimated delivery', value: ORDER.delivery },
            ].map(row => (
              <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                <span style={{ color: 'var(--gray-muted)' }}>{row.label}</span>
                <span style={{ fontWeight: 600, color: 'var(--navy)' }}>{row.value}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 700, paddingTop: 10, borderTop: '1px solid var(--gray-mid)' }}>
              <span style={{ color: 'var(--navy)' }}>Total</span>
              <span style={{ color: 'var(--navy)' }}>{ORDER.price}</span>
            </div>
          </div>
        </div>

        {/* ── Next steps ── */}
        <div className="card fade-up delay-4" style={{ padding: '24px', marginBottom: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--pink)', marginBottom: 20 }}>
            3 things to do next
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {STEPS.map((step, i) => (
              <div key={i} style={{
                display: 'flex', gap: 16, alignItems: 'flex-start',
                padding: '18px 0',
                borderBottom: i < STEPS.length - 1 ? '1px solid var(--gray-mid)' : 'none',
              }}>
                <div className="step-badge">{i + 1}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                    <span style={{ color: 'var(--gray-muted)' }}>{step.icon}</span>
                    <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--navy)' }}>{step.label}</span>
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--gray-muted)', lineHeight: 1.6, marginBottom: step.cta ? 12 : 0 }}>
                    {step.body}
                  </p>
                  {step.cta && (
                    <a href={step.cta.href} className="btn-primary" style={{ fontSize: 13, padding: '9px 18px' }}>
                      {step.cta.label}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Share ── */}
        <div className="card fade-up delay-5" style={{ padding: '24px', marginBottom: 20 }}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--pink)', marginBottom: 8 }}>
              Share with friends
            </div>
            <p style={{ fontSize: 14, color: 'var(--gray-muted)', lineHeight: 1.6 }}>
              Know someone who'd benefit from this? Your referral means they start healthier — and you get $10 off your next order.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {/* X / Twitter */}
            <a
              href={`https://twitter.com/intent/tweet?text=${SHARE_TEXT}`}
              target="_blank" rel="noopener noreferrer"
              className="social-btn"
              style={{ flex: 1, minWidth: 130, justifyContent: 'center' }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M12.6 1h2.3L9.7 7l6 8H11L7.4 9.8 3.3 15H1l5.6-6.4L1 1h4.8l3.3 4.4L12.6 1zm-.8 12.6h1.3L4.2 2.3H2.8l9 11.3z"/>
              </svg>
              Share on X
            </a>
            {/* Facebook */}
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${SHARE_URL}`}
              target="_blank" rel="noopener noreferrer"
              className="social-btn"
              style={{ flex: 1, minWidth: 130, justifyContent: 'center' }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M14 8a6 6 0 10-6.94 5.93v-4.2H5.5V8h1.56V6.66c0-1.54.92-2.39 2.32-2.39.67 0 1.37.12 1.37.12v1.5h-.77c-.76 0-1 .47-1 .95V8h1.69l-.27 1.73H9V13.93A6 6 0 0014 8z"/>
              </svg>
              Facebook
            </a>
            {/* WhatsApp */}
            <a
              href={`https://wa.me/?text=${SHARE_TEXT}`}
              target="_blank" rel="noopener noreferrer"
              className="social-btn"
              style={{ flex: 1, minWidth: 130, justifyContent: 'center' }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 1a7 7 0 00-5.92 10.72L1 15l3.36-1.06A7 7 0 108 1zm0 12.72a5.72 5.72 0 01-2.9-.79l-.21-.12-2 .63.65-1.94-.14-.22A5.72 5.72 0 1113.72 8 5.73 5.73 0 018 13.72zm3.14-4.28c-.17-.09-1.02-.5-1.18-.56-.16-.06-.27-.09-.38.09-.11.17-.44.56-.54.67-.1.11-.2.12-.37.04-.17-.08-.73-.27-1.39-.86a5.2 5.2 0 01-.96-1.2c-.1-.17-.01-.26.07-.35.08-.08.17-.2.26-.3.09-.1.12-.17.18-.28.06-.11.03-.21-.01-.3-.04-.08-.38-.92-.52-1.26-.14-.33-.28-.28-.38-.29h-.33c-.11 0-.29.04-.44.21-.15.17-.58.56-.58 1.37s.59 1.59.67 1.7c.08.11 1.16 1.77 2.81 2.48 1.65.71 1.65.47 1.95.44.3-.03.97-.4 1.11-.78.14-.38.14-.7.1-.77-.04-.07-.15-.11-.32-.19z"/>
              </svg>
              WhatsApp
            </a>
            {/* Copy link */}
            <CopyLinkButton />
          </div>
        </div>

        {/* ── Back to site ── */}
        <div className="fade-up delay-6" style={{ textAlign: 'center', paddingTop: 8 }}>
          <a href="https://elonga.com/en-us" className="btn-ghost">
            ← Back to elonga.com
          </a>
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--gray-mid)',
        background: '#fff',
        padding: '24px',
        textAlign: 'center',
        fontSize: 12,
        color: 'var(--gray-muted)',
      }}>
        © {new Date().getFullYear()} Elonga s.r.o. · <a href="https://elonga.com/privacy" style={{ color: 'var(--gray-muted)' }}>Privacy</a> · <a href="https://elonga.com/terms" style={{ color: 'var(--gray-muted)' }}>Terms</a>
      </footer>
    </div>
  )
}
