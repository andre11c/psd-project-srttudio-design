import { channels } from '../../data/site'

export default function VkWall() {
  const src = `https://vk.com/widget_community.php?group=${channels.vk.handle}&mode=4&wide=1&width=auto&height=520&color1=111317&color2=F1F2F3&color3=AEB8C7`

  return (
    <div className="embed-frame">
      <div className="embed-meta">
        <span className="mono">VK · COMMUNITY</span>
        <a href={channels.vk.url} target="_blank" rel="noreferrer">
          Открыть сообщество →
        </a>
      </div>
      <iframe
        title="Сообщество Project Studio Design во ВКонтакте"
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <p className="embed-note">
        Лента сообщества встроена официальным виджетом VK. Если виджет недоступен из-за блокировки
        сторонних скриптов, откройте оригинал по ссылке.
      </p>
    </div>
  )
}
