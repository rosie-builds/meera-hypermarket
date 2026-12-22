import { useEffect, useRef } from 'react'
import L from 'leaflet'
import { branches, type Lang } from '../data'
import type { Strings } from '../i18n'
import { Icon } from '../icons'

type Props = {
  t: Strings
  lang: Lang
  active: string
  onSelect: (id: string) => void
}

export function Branches({ t, lang, active, onSelect }: Props) {
  const mapEl = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const layerRef = useRef<L.LayerGroup | null>(null)
  const markersRef = useRef<Record<string, L.Marker>>({})
  const first = useRef(true)

  useEffect(() => {
    if (!mapEl.current || mapRef.current) return
    const map = L.map(mapEl.current, { scrollWheelZoom: false, zoomControl: true })
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
    }).addTo(map)
    mapRef.current = map
    layerRef.current = L.layerGroup().addTo(map)
    setTimeout(() => map.invalidateSize(), 220)
    return () => { map.remove(); mapRef.current = null }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    const layer = layerRef.current
    if (!map || !layer) return
    layer.clearLayers()
    markersRef.current = {}
    const bounds = L.latLngBounds(branches.map((b) => [b.lat, b.lng] as [number, number]))
    branches.forEach((b, i) => {
      const icon = L.divIcon({
        className: '',
        html: `<div class="map-pin"><span>${i + 1}</span></div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 34],
        popupAnchor: [0, -30],
      })
      const marker = L.marker([b.lat, b.lng], { icon, title: b.name[lang] }).addTo(layer)
      marker.bindPopup(
        `<strong>${b.name[lang]}</strong><br/><span style="font-size:12px">${b.address[lang]}</span><br/><span style="font-size:12px">${t.branches.hours}: ${b.hours[lang]}</span>`,
      )
      marker.on('click', () => onSelect(b.id))
      markersRef.current[b.id] = marker
    })
    map.fitBounds(bounds, { padding: [46, 46] })
  }, [lang, t, onSelect])

  useEffect(() => {
    const map = mapRef.current
    const marker = markersRef.current[active]
    if (!map || !marker) return
    Object.entries(markersRef.current).forEach(([id, m]) => {
      const el = m.getElement()?.querySelector('.map-pin')
      if (el) el.classList.toggle('active', id === active)
    })
    if (first.current) { first.current = false; return }
    map.flyTo([marker.getLatLng().lat, marker.getLatLng().lng], Math.max(map.getZoom(), 13), { duration: 0.9 })
    marker.openPopup()
  }, [active])

  return (
    <section className="section" id="branches">
      <div className="container">
        <div className="head-row">
          <div className="section-head">
            <span className="eyebrow">{t.branches.eyebrow}</span>
            <h2 className="h2">{t.branches.title}</h2>
            <p className="lead">{t.branches.sub}</p>
          </div>
          <span className="chip" style={{ pointerEvents: 'none' }}>{branches.length} {t.branches.all}</span>
        </div>

        <div className="branch-hero reveal">
          <img src="/img/store-front.webp" alt={t.branches.heroTitle} loading="lazy" />
          <div className="branch-hero-copy">
            <span className="eyebrow">{t.branches.eyebrow}</span>
            <h3>{t.branches.heroTitle}</h3>
            <p>{t.branches.heroSub}</p>
          </div>
        </div>

        <div className="branches-grid">
          <div className="map-card reveal">
            <div className="map" ref={mapEl} role="application" aria-label={t.branches.title} />
            <div className="map-note">{t.branches.mapNote}</div>
          </div>

          <div className="branch-list reveal d1">
            {branches.map((b) => (
              <button
                key={b.id}
                className={`branch-card ${active === b.id ? 'active' : ''}`}
                onClick={() => onSelect(b.id)}
                aria-pressed={active === b.id}
              >
                <div className="branch-head">
                  <span className="branch-name">{b.name[lang]}</span>
                  <span className="branch-city">{b.city[lang]}</span>
                </div>
                <span className="branch-addr">{b.address[lang]}</span>
                <div className="branch-meta">
                  <span><b>{t.branches.hours}</b>{b.hours[lang]}</span>
                  <span><b>{t.branches.phone}</b><span dir="ltr">{b.phone}</span></span>
                </div>
                <div className="branch-tags">
                  {b.tags.map((tag) => <span className="tag" key={tag.en}>{tag[lang]}</span>)}
                </div>
                <a
                  className="dir-link"
                  href={`https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lng}`}
                  target="_blank" rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Icon name="directions" /> {t.branches.directions}
                </a>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
