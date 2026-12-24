import SplitTitle from '../motion/SplitTitle'

export default function PageHeader({
  index,
  kicker,
  title,
  text,
}: {
  index: string
  kicker: string
  title: string
  text: string
}) {
  return (
    <header className="page-header">
      <div>
        <div className="page-kicker">
          PSD / {index} · {kicker}
        </div>
        <SplitTitle lines={[title]} as="h1" />
      </div>
      <p>{text}</p>
    </header>
  )
}
