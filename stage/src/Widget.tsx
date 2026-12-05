import type { CSSProperties } from 'react'
import { G, type Glyph } from './icons'

export type Spec = {
  title: string
  icon: Glyph
  accent: string
  surface: 'white' | 'tinted' | 'graphite'
  num: string
  unit?: string
  cap?: string
  /** Medium only: the date on the right of the head, and the line under the bar. */
  date?: string
  since?: string
  foot?: 'bar' | 'dots' | 'fill'
  p?: number
  plus?: boolean
}

export const SPECS = {
  lisbon: { title: 'Lisbon', icon: 'plane', accent: '#0A84FF', surface: 'white', num: '23', unit: 'days', date: 'Sat, 5 Dec', since: 'Since 11 Nov', foot: 'bar', p: 0.06 },
  payday: { title: 'Payday', icon: 'coin', accent: '#30D158', surface: 'tinted', num: '18', unit: 'days', date: 'Mon, 30 Nov', since: 'Since 30 Oct', foot: 'bar', p: 0.42 },
  mum: { title: 'Mum', icon: 'heart', accent: '#FF375F', surface: 'tinted', num: '9', unit: 'days', cap: 'since we last talked' },
  water: { title: 'Water', icon: 'drop', accent: '#0A84FF', surface: 'tinted', num: '5', unit: 'of 8', foot: 'fill', p: 5 / 8, plus: true },
  reading: { title: 'Reading', icon: 'book', accent: '#FF9F0A', surface: 'graphite', num: '12', unit: 'days', foot: 'dots', p: 6 / 7 },
  bitcoin: { title: 'Bitcoin', icon: 'btc', accent: '#FF9F0A', surface: 'graphite', num: '$98,420', cap: 'updated just now' },
} satisfies Record<string, Spec>

export type SpecKey = keyof typeof SPECS

/** One SmallWorks widget, sized in --u so it draws at any scale (100u is a small widget's side). */
export function Widget({ spec, size = 'small', u, className }: { spec: Spec; size?: 'small' | 'medium'; u: number; className?: string }) {
  const p = spec.p ?? 0
  const style = { '--u': `${u}px`, '--a': spec.accent, '--p': `${spec.foot === 'fill' ? 28 + p * 42 : p * 100}%` } as CSSProperties
  return (
    <div className={`hw hw--${spec.surface} hw--${size}${spec.foot === 'fill' ? ' hw--filled' : ''}${className ? ` ${className}` : ''}`} style={style}>
      {spec.foot === 'fill' && <div className="hw__fill" />}
      <div className="hw__head">
        <G name={spec.icon} className="hw__icon" />
        <span>{spec.title}</span>
        {size === 'medium' && spec.date && <span className="hw__date">{spec.date}</span>}
      </div>
      {spec.plus && (
        <span className="hw__plus">
          <G name="plus" />
        </span>
      )}
      <div className="hw__body">
        <span className="hw__num">{spec.num}</span>
        {spec.unit && <span className="hw__unit">{spec.unit}</span>}
      </div>
      {spec.cap && <div className="hw__cap">{spec.cap}</div>}
      {spec.foot === 'bar' && (
        <>
          <div className="hw__bar">
            <i />
          </div>
          {size === 'medium' && spec.since && (
            <div className="hw__row">
              <span>{spec.since}</span>
              <span>{spec.date}</span>
            </div>
          )}
        </>
      )}
      {spec.foot === 'dots' && (
        <div className="hw__dots">
          {[0, 1, 2, 3, 4, 5, 6].map((k) => (
            <i key={k} data-off={k >= Math.round(p * 7) || undefined} />
          ))}
        </div>
      )}
    </div>
  )
}
