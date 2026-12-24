import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import Reveal from '../components/motion/Reveal'
import Mark from '../components/brand/Mark'
import WireLattice from '../components/geometry/WireLattice'
import ScrollStroke from '../components/geometry/ScrollStroke'
import Timeline from '../components/about/Timeline'
import { PUBLIC_CHANNELS, site } from '../data/site'
import { founder, supporter, principles } from '../data/about'

export default function AboutPage() {
  return (
    <>
      <PageHeader
        index="05"
        kicker="FIELD"
        title="About"
        text="История, основатель и метод Project Studio Design. Коротко: пространство дизайна, технологий и идей."
      />

      <section className="section origin-block">
        <div className="section-index">
          <span>FOUNDING</span>
          <span>{site.founded.toUpperCase()}</span>
        </div>
        <Reveal>
          <h2 className="display" style={{ fontSize: 'clamp(40px, 6vw, 84px)', maxWidth: '16ch' }}>
            Проект основан 18–20 сентября 2026 года.
          </h2>
        </Reveal>
        <p className="lede" style={{ marginTop: 24, maxWidth: '62ch' }}>
          Интервал важнее одного выбранного дня. Project Studio Design появляется как самостоятельное
          поле, а не как агентство с легендой основания.
        </p>
        <Link className="mono section-more" to="/history">
          ОТКРЫТЬ ИСТОРИЮ ПРОЕКТА →
        </Link>
      </section>

      <section className="section people-block">
        <div className="people-grid">
          <article>
            <span className="mono">FOUNDER</span>
            <h2>{founder.name}</h2>
            <p className="mono" style={{ color: 'var(--accent)', margin: '8px 0 16px' }}>
              {founder.role}
            </p>
            <p>{founder.text}</p>
          </article>
          <article>
            <span className="mono">SUPPORT</span>
            <h2>{supporter.name}</h2>
            <p className="mono" style={{ color: 'var(--muted)', margin: '8px 0 16px' }}>
              {supporter.role}
            </p>
            <p>{supporter.text}</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-index">
          <span>TIMELINE</span>
          <span>KNOWN / OPEN</span>
        </div>
        <Timeline />
      </section>

      <section className="section">
        <div className="about-grid">
          <Reveal>
            <article>
              <h3>Происхождение</h3>
              <p>
                Project Studio Design складывается как самостоятельное поле, в котором графический и
                цифровой дизайн соседствует с визуальными экспериментами, исследованиями и
                собственными разработками. Сайт — не презентация услуг, а публичная форма этой среды.
              </p>
            </article>
          </Reveal>
          <Reveal delay={80}>
            <article>
              <h3>Концепция</h3>
              <p>
                {site.concept}. Премиальный минимализм, техническая геометрия, кинетическая
                типографика и пространственные композиции. Фирменный модуль из двух смещённых
                скруглённых квадратов задаёт язык всего пространства.
              </p>
            </article>
          </Reveal>
          <Reveal>
            <article>
              <h3>Направления</h3>
              <p>
                Дизайн систем и носителей. Визуальные пластины и кинетическая форма. Интерактивные
                цифровые объекты. Исследования ИИ и инструментов. Редакционные публикации.
              </p>
            </article>
          </Reveal>
          <Reveal delay={80}>
            <article>
              <h3>Чего здесь нет</h3>
              <p>
                Нет выдуманной команды, клиентских логотипов, наград, отзывов и искусственных
                показателей аудитории. Если работа выходит за пределы этой площадки, она появляется в
                Projects или Journal как конкретный объект.
              </p>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <ScrollStroke />
        <div className="section-index">
          <span>PRINCIPLES</span>
          <span>FOUR RULES</span>
        </div>
        <ul className="principle-list">
          {principles.map((item) => (
            <li key={item.n}>
              <span className="mono">{item.n}</span>
              <div>
                <strong>{item.title}</strong>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="about-grid">
          <div>
            <div className="section-index">
              <span>CONTACT</span>
              <span>OPEN CHANNELS</span>
            </div>
            <p style={{ color: 'var(--muted)', maxWidth: '46ch', marginBottom: 24 }}>
              Если вы смотрите этот сайт как пространство, а не как форму заявки — этого достаточно.
              Официальные площадки проекта открыты.
            </p>
            <ul className="contact-list">
              {PUBLIC_CHANNELS.map((channel) => (
                <li key={channel.id}>
                  <a href={channel.url} target="_blank" rel="noreferrer">
                    {channel.label} · {channel.handle}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            </ul>
            <div style={{ marginTop: 36, display: 'flex', gap: 24, flexWrap: 'wrap' }}>
              <Link className="mono" to="/history">
                ИСТОРИЯ ПРОЕКТА →
              </Link>
              <Link className="mono" to="/">
                ← BACK TO INDEX
              </Link>
            </div>
          </div>
          <div className="about-construct">
            <WireLattice />
            <Mark size={120} tone="line" title="Project Studio Design" />
          </div>
        </div>
      </section>
    </>
  )
}
