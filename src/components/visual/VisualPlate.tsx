import { MARK_PATH } from '../../lib/geometry'

const palettes = [
  { fill: '#F1F2F3', line: 'rgba(241,242,243,0.22)', accent: '#AEB8C7' },
  { fill: '#AEB8C7', line: 'rgba(174,184,199,0.28)', accent: '#F1F2F3' },
]

export default function VisualPlate({ variant = 1, className = '' }: { variant?: number; className?: string }) {
  const v = ((variant - 1) % 8) + 1
  const p = palettes[v % 2]

  return (
    <svg className={className} viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="800" height="500" fill="#111317" />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={`v${i}`} x1={80 * (i + 1)} y1="0" x2={80 * (i + 1)} y2="500" stroke={p.line} />
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <line key={`h${i}`} x1="0" y1={70 * (i + 1)} x2="800" y2={70 * (i + 1)} stroke={p.line} />
      ))}

      {v === 1 && (
        <>
          <g transform="translate(210,70) scale(2.4)" fill={p.fill}>
            <path d={MARK_PATH} />
          </g>
          <circle cx="640" cy="120" r="46" fill="none" stroke={p.accent} />
        </>
      )}
      {v === 2 && (
        <>
          <polygon points="400,40 760,250 400,460 40,250" fill="none" stroke={p.accent} />
          <polygon points="400,90 680,250 400,410 120,250" fill="none" stroke={p.line} />
          <g transform="translate(300,150) scale(2)" fill="none" stroke={p.fill} strokeWidth="1.2">
            <path d={MARK_PATH} />
          </g>
        </>
      )}
      {v === 3 && (
        <>
          <rect x="80" y="70" width="280" height="360" fill="none" stroke={p.accent} />
          <g transform="translate(360,90) scale(2.8)" fill={p.fill} opacity="0.92">
            <path d={MARK_PATH} />
          </g>
        </>
      )}
      {v === 4 && (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1="80" y1={90 + i * 70} x2="720" y2={90 + i * 70} stroke={p.accent} strokeOpacity={0.35 + i * 0.1} />
          ))}
          <g transform="translate(90,160) scale(1.6)" fill={p.fill}>
            <path d={MARK_PATH} />
          </g>
          <g transform="translate(470,90) scale(2.2)" fill="none" stroke={p.fill} strokeWidth="1.4">
            <path d={MARK_PATH} />
          </g>
        </>
      )}
      {v === 5 && (
        <>
          <g transform="translate(140,40) scale(3.4)" fill="none" stroke={p.fill} strokeWidth="0.7">
            <path d={MARK_PATH} />
          </g>
          <g transform="translate(220,90) scale(2.6)" fill="none" stroke={p.accent} strokeWidth="0.8">
            <path d={MARK_PATH} />
          </g>
        </>
      )}
      {v === 6 && (
        <>
          <circle cx="400" cy="250" r="160" fill="none" stroke={p.line} />
          <g transform="translate(250,100) rotate(-12 50 50) scale(2.1)" fill={p.fill}>
            <path d={MARK_PATH} />
          </g>
          <text x="72" y="430" fill={p.accent} fontFamily="ui-monospace, monospace" fontSize="12" letterSpacing="3">
            PLATE / FIELD
          </text>
        </>
      )}
      {v === 7 && (
        <>
          <g transform="translate(80,40) scale(2.8)" fill={p.fill} opacity="0.18">
            <path d={MARK_PATH} />
          </g>
          <g transform="translate(240,90) scale(2.8)" fill={p.fill} opacity="0.45">
            <path d={MARK_PATH} />
          </g>
          <g transform="translate(400,140) scale(2.8)" fill={p.fill}>
            <path d={MARK_PATH} />
          </g>
          <line x1="40" y1="40" x2="760" y2="460" stroke={p.accent} strokeOpacity="0.4" />
        </>
      )}
      {v === 8 && (
        <>
          <rect x="180" y="80" width="440" height="340" fill="none" stroke={p.line} />
          <g transform="translate(300,150) scale(2)" fill={p.fill}>
            <path d={MARK_PATH} />
          </g>
        </>
      )}

      <text x="24" y="32" fill="#858B95" fontFamily="ui-monospace, monospace" fontSize="11" letterSpacing="2">
        {String(v).padStart(2, '0')} / 08
      </text>
      <text x="680" y="32" fill="#858B95" fontFamily="ui-monospace, monospace" fontSize="11" letterSpacing="2">
        X 00.{variant}0
      </text>
    </svg>
  )
}
