import { MARK_MODULE, MARK_PATH, MARK_VIEWBOX } from '../../lib/geometry'

type MarkProps = {
  size?: number | string
  tone?: 'light' | 'dark' | 'line'
  className?: string
  title?: string
}

export default function Mark({ size = 28, tone = 'light', className, title }: MarkProps) {
  const fill = tone === 'line' ? 'none' : tone === 'dark' ? '#111317' : '#F1F2F3'
  const stroke = tone === 'line' ? '#AEB8C7' : 'none'
  const { size: s, offset, radius } = MARK_MODULE

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox={MARK_VIEWBOX}
      fill={fill}
      stroke={stroke}
      strokeWidth={tone === 'line' ? 1.6 : 0}
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
    >
      {title ? <title>{title}</title> : null}
      {tone === 'line' ? (
        <path d={MARK_PATH} />
      ) : (
        <>
          <rect x={0} y={0} width={s} height={s} rx={radius} ry={radius} />
          <rect x={offset} y={offset} width={s} height={s} rx={radius} ry={radius} />
        </>
      )}
    </svg>
  )
}
