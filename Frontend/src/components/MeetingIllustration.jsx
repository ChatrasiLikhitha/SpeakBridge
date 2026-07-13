const participants = [
  { name: 'Sofia', country: '🇫🇷', flag: 'FR', caption: '"Je suis prêt pour la réunion"', translated: 'I\'m ready for the meeting', color: '#FF6B6B', avatar: 'S', speaking: true },
  { name: 'Kenji', country: '🇯🇵', flag: 'JP', caption: '「素晴らしいアイデアです」', translated: 'That\'s a brilliant idea', color: '#FF8E53', avatar: 'K', speaking: false },
  { name: 'Amara', country: '🇳🇬', flag: 'NG', caption: '"Let\'s move forward"', translated: 'Let\'s move forward', color: '#EC4899', avatar: 'A', speaking: false },
  { name: 'Miguel', country: '🇲🇽', flag: 'MX', caption: '"Estoy de acuerdo"', translated: 'I agree with that', color: '#8B5CF6', avatar: 'M', speaking: false },
]

export default function MeetingIllustration() {
  return (
    <div style={{ position: 'relative', width: 480, maxWidth: '100%' }}>
      {/* Main card */}
      <div style={{
        background: '#FFFFFF',
        borderRadius: 24,
        boxShadow: '0 32px 80px rgba(0,0,0,0.12), 0 0 0 1px rgba(243,215,208,0.6)',
        padding: 20,
        position: 'relative',
      }}>
        {/* Header bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#FF6B6B' }} />
            <span style={{ fontSize: 12, fontWeight: 600, color: '#1F2937' }}>MeetBridge AI — Global Team Sync</span>
          </div>
          <div style={{ display: 'flex', gap: 4 }}>
            {['#FF6B6B', '#FF8E53', '#4ADE80'].map((c, i) => (
              <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c, opacity: 0.7 }} />
            ))}
          </div>
        </div>

        {/* 2×2 grid of participants */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
          {participants.map((p, i) => (
            <div key={i} style={{
              background: p.speaking ? `linear-gradient(135deg, ${p.color}15, ${p.color}08)` : '#F9FAFB',
              border: p.speaking ? `1.5px solid ${p.color}40` : '1.5px solid #F3F4F6',
              borderRadius: 14,
              padding: '12px 12px 10px',
              position: 'relative',
              transition: 'all 0.2s',
            }}>
              {/* Country flag */}
              <div style={{ position: 'absolute', top: 8, right: 8, fontSize: 14 }}>{p.country}</div>

              {/* Avatar */}
              <div style={{
                width: 36, height: 36, borderRadius: '50%',
                background: `linear-gradient(135deg, ${p.color}, ${p.color}99)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontWeight: 700, fontSize: 15,
                marginBottom: 8,
                boxShadow: p.speaking ? `0 0 0 3px ${p.color}30` : 'none',
              }}>{p.avatar}</div>

              <div style={{ fontSize: 11, fontWeight: 600, color: '#374151', marginBottom: 6 }}>{p.name}</div>

              {/* Caption line */}
              <div style={{
                background: 'rgba(255,255,255,0.9)',
                borderRadius: 6,
                padding: '4px 6px',
                backdropFilter: 'blur(4px)',
              }}>
                <p style={{ fontSize: 9, color: '#6B7280', lineHeight: 1.4, marginBottom: 2, fontStyle: 'italic' }}>{p.caption}</p>
                <p style={{ fontSize: 9, color: p.color, lineHeight: 1.4, fontWeight: 600 }}>→ {p.translated}</p>
              </div>

              {/* Speaking indicator */}
              {p.speaking && (
                <div style={{
                  position: 'absolute', bottom: 8, right: 8,
                  display: 'flex', gap: 2, alignItems: 'flex-end',
                }}>
                  {[3, 6, 4, 7, 3].map((h, j) => (
                    <div key={j} style={{
                      width: 2, height: h, background: p.color,
                      borderRadius: 1, opacity: 0.8,
                      animation: `wave${j} 0.8s ease-in-out infinite`,
                    }} />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom controls bar */}
        <div style={{
          background: '#F9FAFB',
          borderRadius: 12,
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', gap: 8 }}>
            {['🎤', '📷', '🖥️'].map((icon, i) => (
              <div key={i} style={{
                width: 32, height: 32, borderRadius: 8,
                background: i === 0 ? 'linear-gradient(135deg, #FF6B6B, #FF8E53)' : '#FFFFFF',
                border: i !== 0 ? '1px solid #E5E7EB' : 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
                boxShadow: i === 0 ? '0 2px 8px rgba(255,107,107,0.3)' : 'none',
              }}>{icon}</div>
            ))}
          </div>
          <div style={{ fontSize: 11, color: '#6B7280', fontWeight: 500 }}>4 participants · 23:41</div>
          <div style={{
            padding: '5px 10px', borderRadius: 6,
            background: 'rgba(255,107,107,0.08)', border: '1px solid rgba(255,107,107,0.2)',
            fontSize: 10, fontWeight: 600, color: '#FF6B6B',
          }}>● LIVE</div>
        </div>
      </div>

      {/* Floating AI badge */}
      <div style={{
        position: 'absolute', top: -16, right: -16,
        background: 'linear-gradient(135deg, #FF6B6B, #EC4899)',
        borderRadius: 12, padding: '8px 14px',
        boxShadow: '0 8px 24px rgba(255,107,107,0.4)',
        display: 'flex', alignItems: 'center', gap: 7,
        animation: 'float 3s ease-in-out infinite',
      }}>
        <span style={{ fontSize: 16 }}>🌐</span>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#fff' }}>AI Translation</div>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.8)' }}>50+ languages · Real-time</div>
        </div>
      </div>

      {/* Floating accuracy badge */}
      <div style={{
        position: 'absolute', bottom: -14, left: -16,
        background: '#FFFFFF',
        borderRadius: 12, padding: '8px 14px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
        border: '1px solid #F3D7D0',
        display: 'flex', alignItems: 'center', gap: 8,
        animation: 'float2 3.5s ease-in-out infinite',
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: 'linear-gradient(135deg, rgba(255,107,107,0.1), rgba(236,72,153,0.1))',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
        }}>✓</div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#1F2937' }}>99.8% Accuracy</div>
          <div style={{ fontSize: 11, color: '#6B7280' }}>AI-verified translations</div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes wave0 { 0%,100%{height:3px} 50%{height:8px} }
        @keyframes wave1 { 0%,100%{height:6px} 50%{height:10px} }
        @keyframes wave2 { 0%,100%{height:4px} 50%{height:7px} }
        @keyframes wave3 { 0%,100%{height:7px} 50%{height:12px} }
        @keyframes wave4 { 0%,100%{height:3px} 50%{height:6px} }
      `}</style>
    </div>
  )
}
