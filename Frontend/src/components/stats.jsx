const stats = [
  { value: '50+', label: 'Languages', icon: '🌐', desc: 'Supported worldwide' },
  { value: '99.8%', label: 'Accuracy', icon: '🎯', desc: 'AI-verified precision' },
  { value: '10K+', label: 'Meetings', icon: '📅', desc: 'Hosted every month' },
  { value: '24/7', label: 'AI Assistant', icon: '🤖', desc: 'Always available' },
]

export default function Stats() {
  return (
    <section style={{ padding: '0 24px 80px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{
        background: 'linear-gradient(135deg, rgba(255,107,107,0.06) 0%, rgba(236,72,153,0.04) 100%)',
        border: '1px solid #F3D7D0',
        borderRadius: 24,
        padding: '40px 48px',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 0,
      }}>
        {stats.map((s, i) => (
          <div key={i} style={{
            textAlign: 'center',
            padding: '8px 24px',
            borderRight: i < 3 ? '1px solid #F3D7D0' : 'none',
          }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
            <div style={{
              fontSize: 36, fontWeight: 800, letterSpacing: '-0.03em',
              background: 'linear-gradient(135deg, #FF6B6B, #FF8E53)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              lineHeight: 1.1, marginBottom: 4,
            }}>{s.value}</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1F2937', marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontSize: 12, color: '#9CA3AF' }}>{s.desc}</div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          section > div { grid-template-columns: repeat(2, 1fr) !important; padding: 24px !important; }
          section > div > div { border-right: none !important; border-bottom: 1px solid #F3D7D0; padding: 16px !important; }
          section > div > div:nth-child(3),
          section > div > div:nth-child(4) { border-bottom: none !important; }
        }
      `}</style>
    </section>
  )
}
