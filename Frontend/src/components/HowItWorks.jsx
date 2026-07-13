const steps = [
  {
    num: '01',
    icon: '📅',
    title: 'Schedule Meeting',
    desc: 'Set up your meeting with smart timezone detection and language preferences for each participant.',
    color: '#FF6B6B',
  },
  {
    num: '02',
    icon: '✉️',
    title: 'Invite Participants',
    desc: 'Send smart invitations. Each participant receives an invite in their native language automatically.',
    color: '#FF8E53',
  },
  {
    num: '03',
    icon: '🎤',
    title: 'Speak Naturally',
    desc: 'Talk in your own language, at your natural pace. Our AI listens and translates in real-time.',
    color: '#EC4899',
  },
  {
    num: '04',
    icon: '🌍',
    title: 'Everyone Reads in Their Language',
    desc: 'Participants read live translations and captions in their preferred language. Zero friction.',
    color: '#8B5CF6',
  },
]

export default function HowItWorks() {
  return (
    <section style={{ padding: '80px 24px', background: '#FFF7F5' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(236,72,153,0.08)', border: '1px solid rgba(236,72,153,0.2)',
            borderRadius: 999, padding: '4px 14px', marginBottom: 20,
          }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#EC4899', letterSpacing: '0.05em', textTransform: 'uppercase' }}>How It Works</span>
          </div>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800,
            letterSpacing: '-0.03em', color: '#1F2937', marginBottom: 14, lineHeight: 1.15,
          }}>
            From setup to multilingual in 4 steps
          </h2>
          <p style={{ fontSize: 16, color: '#6B7280', maxWidth: 480, margin: '0 auto', lineHeight: 1.65 }}>
            No technical expertise required. MeetBridge AI handles the complexity so you can focus on the conversation.
          </p>
        </div>

        {/* Steps */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, position: 'relative' }}>
          {/* Connector line */}
          <div style={{
            position: 'absolute', top: 52, left: '12%', right: '12%', height: 2,
            background: 'linear-gradient(90deg, #FF6B6B, #FF8E53, #EC4899, #8B5CF6)',
            opacity: 0.2, borderRadius: 2, zIndex: 0,
          }} />

          {steps.map((step, i) => (
            <div key={i} style={{
              background: '#FFFFFF',
              border: '1.5px solid #F3D7D0',
              borderRadius: 20,
              padding: '28px 24px',
              position: 'relative',
              transition: 'all 0.25s',
              zIndex: 1,
            }}
              onMouseEnter={e => {
                const el = e.currentTarget;
                el.style.boxShadow = `0 20px 48px ${step.color}18`
                el.style.borderColor = `${step.color}40`
                el.style.transform = 'translateY(-4px)'
              }}
              onMouseLeave={e => {
               const el = e.currentTarget;
                el.style.boxShadow = 'none'
                el.style.borderColor = '#F3D7D0'
                el.style.transform = 'translateY(0)'
              }}
            >
              {/* Step number */}
              <div style={{
                fontSize: 11, fontWeight: 800, color: step.color,
                letterSpacing: '0.08em', marginBottom: 14, opacity: 0.7,
              }}>{step.num}</div>

              {/* Icon circle */}
              <div style={{
                width: 52, height: 52, borderRadius: 16,
                background: `linear-gradient(135deg, ${step.color}20, ${step.color}08)`,
                border: `1.5px solid ${step.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 24, marginBottom: 18,
              }}>{step.icon}</div>

              <h3 style={{
                fontSize: 16, fontWeight: 700, color: '#1F2937',
                marginBottom: 10, letterSpacing: '-0.01em',
              }}>{step.title}</h3>

              <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.65 }}>{step.desc}</p>

              {/* Step indicator dot */}
              <div style={{
                position: 'absolute', top: -6, right: 20,
                width: 12, height: 12, borderRadius: '50%',
                background: step.color,
                boxShadow: `0 0 0 3px ${step.color}25`,
              }} />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .steps-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .connector { display: none !important; }
        }
        @media (max-width: 600px) {
          .steps-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
