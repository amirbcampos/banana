import { useEffect, useRef, useState } from 'react'
import './App.css'

const BANANA_EMOJIS = ['🍌', '🍌', '🍌', '🐒', '🍌', '🌟', '🍌', '🍌']

function FloatingBanana({ style, emoji }) {
  return (
    <div className="floating-banana" style={style}>
      {emoji}
    </div>
  )
}

function BananaRain() {
  const [bananas, setBananas] = useState([])

  useEffect(() => {
    const items = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
      size: 1.2 + Math.random() * 2,
      emoji: BANANA_EMOJIS[Math.floor(Math.random() * BANANA_EMOJIS.length)],
    }))
    setBananas(items)
  }, [])

  return (
    <div className="banana-rain">
      {bananas.map((b) => (
        <FloatingBanana
          key={b.id}
          emoji={b.emoji}
          style={{
            left: `${b.left}%`,
            animationDelay: `${b.delay}s`,
            animationDuration: `${b.duration}s`,
            fontSize: `${b.size}rem`,
          }}
        />
      ))}
    </div>
  )
}

function SpinningBanana() {
  return <div className="spinning-banana">🍌</div>
}

function BouncingBanana() {
  return <div className="bouncing-banana">🍌</div>
}

function BananaCounter() {
  const [count, setCount] = useState(0)

  return (
    <div className="banana-counter">
      <p className="counter-label">Bananas Collected</p>
      <div className="counter-display">{count} 🍌</div>
      <button className="banana-btn" onClick={() => setCount((c) => c + 1)}>
        +1 Banana
      </button>
      <button className="banana-btn secondary" onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  )
}

function PulseBanner() {
  return (
    <div className="pulse-banner">
      <span>🍌</span>
      <span>BANANA WORLD</span>
      <span>🍌</span>
    </div>
  )
}

function BananaTrail() {
  const [trails, setTrails] = useState([])
  const idRef = useRef(0)

  const handleMouseMove = (e) => {
    const id = idRef.current++
    const x = e.clientX
    const y = e.clientY
    setTrails((prev) => [...prev.slice(-18), { id, x, y }])
  }

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <>
      {trails.map((t, i) => (
        <div
          key={t.id}
          className="trail-banana"
          style={{
            left: t.x,
            top: t.y,
            opacity: (i + 1) / trails.length,
            fontSize: `${0.5 + ((i + 1) / trails.length) * 1}rem`,
          }}
        >
          🍌
        </div>
      ))}
    </>
  )
}

function WaveBananas() {
  return (
    <div className="wave-row">
      {Array.from({ length: 10 }, (_, i) => (
        <span
          key={i}
          className="wave-banana"
          style={{ animationDelay: `${i * 0.12}s` }}
        >
          🍌
        </span>
      ))}
    </div>
  )
}

export default function App() {
  return (
    <div className="app">
      <BananaTrail />
      <BananaRain />

      <header className="hero">
        <PulseBanner />
        <h1 className="hero-title">
          <span className="wiggle">B</span>
          <span className="wiggle" style={{ animationDelay: '0.1s' }}>a</span>
          <span className="wiggle" style={{ animationDelay: '0.2s' }}>n</span>
          <span className="wiggle" style={{ animationDelay: '0.3s' }}>a</span>
          <span className="wiggle" style={{ animationDelay: '0.4s' }}>n</span>
          <span className="wiggle" style={{ animationDelay: '0.5s' }}>a</span>
          {'  '}
          <span className="wiggle" style={{ animationDelay: '0.6s' }}>L</span>
          <span className="wiggle" style={{ animationDelay: '0.7s' }}>a</span>
          <span className="wiggle" style={{ animationDelay: '0.8s' }}>n</span>
          <span className="wiggle" style={{ animationDelay: '0.9s' }}>d</span>
        </h1>
        <p className="hero-subtitle">The most a-peel-ing place on the web 🍌</p>
        <WaveBananas />
      </header>

      <section className="features">
        <div className="feature-card">
          <SpinningBanana />
          <h2>Spin & Shine</h2>
          <p>Watch our bananas spin into your heart forever.</p>
        </div>
        <div className="feature-card">
          <BouncingBanana />
          <h2>Bounce Around</h2>
          <p>Bouncy bananas that never stop jumping for joy.</p>
        </div>
        <div className="feature-card center">
          <BananaCounter />
        </div>
      </section>

      <section className="facts">
        <h2 className="facts-title">🍌 Banana Facts 🍌</h2>
        <div className="facts-grid">
          {[
            { icon: '🌍', text: 'Bananas are the world\'s most popular fruit' },
            { icon: '💛', text: 'A banana cluster is called a "hand"' },
            { icon: '☢️', text: 'Bananas are slightly radioactive' },
            { icon: '😴', text: 'Bananas contain tryptophan to help you sleep' },
            { icon: '⚡', text: 'Athletes eat bananas for natural energy' },
            { icon: '🐒', text: 'Monkeys peel bananas from the bottom up' },
          ].map((f, i) => (
            <div key={i} className="fact-card">
              <span className="fact-icon">{f.icon}</span>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <WaveBananas />
        <p>Made with 🍌 and love</p>
      </footer>
    </div>
  )
}
