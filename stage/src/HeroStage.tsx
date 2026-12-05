import { Scan } from 'lucide-react'
import { Stage } from './kit/stage'
import { Phone } from './kit/phone'
import { Keyboard } from './kit/ios'
import { Collapse } from './kit/motion/Collapse'
import { Check } from './kit/parts/Check'
import type { Act } from './kit/act'
import { G } from './icons'
import { SPECS, Widget, type SpecKey } from './Widget'
import './hero.css'

// The home page hero: SmallWorks making a widget from one sentence, on an
// iPhone, the way the app does it. Four beats and a payoff:
//
//   1. The Make sheet is up over Widgets, keyboard out, the box empty.
//   2. A sentence is typed into the box and sent.
//   3. The sheet grows; the sentence sits at the top as a bubble while the
//      checklist ticks through: reading it, thinking it through, checking it.
//   4. The widget sweeps in over its dotted outline: "Lisbon is ready."
//   5. Add to Home Screen: the sheet goes and the widget drops into Widgets.
//
// It runs as a conveyor rather than rewinding: "+" opens Make again and the
// next sentence is typed, so each pass adds a widget at the top of the grid
// and the oldest falls past the crop, swapped while the sheet covers it.
//
// Coordinates are iPhone points; the Phone scales them as a whole.

type Sheet = 'medium' | 'large' | 'down'
type View = 'compose' | 'build' | 'done'
type S = {
  sheet: Sheet
  view: View
  typed: string
  steps: number
  cur: number
  /** Which sentences have been made, oldest first. */
  made: number[]
  /** Whether the newest made widget has dropped into the grid. */
  landed: boolean
}

const MAKES: { said: string; key: SpecKey; suggest: [string, string, string] }[] = [
  { said: 'days until my trip to Lisbon', key: 'lisbon', suggest: ['Lisbon', 'trip', 'to'] },
  { said: 'days until payday', key: 'payday', suggest: ['payday', 'pay', 'paid'] },
  { said: 'days since I last called Mum', key: 'mum', suggest: ['Mum', 'my', 'called'] },
]

const STEPS = ['Reading what you asked', 'Thinking it through', 'Checking it']

const START: S = { sheet: 'medium', view: 'compose', typed: '', steps: 0, cur: 0, made: [], landed: true }
const POSTER: S = { ...START, sheet: 'large', view: 'done', steps: 3 }

const script = async (a: Act<S>) => {
  for (let n = 0; ; n++) {
    const make = MAKES[n % MAKES.length]
    await a.wait(n === 0 ? 1000 : 450)
    a.mark('type')
    for (let i = 1; i <= make.said.length; i++) {
      a.put({ typed: make.said.slice(0, i) })
      await a.wait(make.said[i - 1] === ' ' ? 70 : 52)
    }
    await a.wait(500)
    a.mark('send')
    await a.click('send')
    a.put({ sheet: 'large', view: 'build', steps: 0 })
    await a.wait(700)
    for (let k = 1; k <= STEPS.length; k++) {
      a.put({ steps: k })
      await a.wait(k === STEPS.length ? 420 : 640)
    }
    a.mark('done')
    a.put({ view: 'done' })
    await a.wait(2600)
    a.mark('add')
    await a.click({ at: 'add', x: 0.8, y: 0.55 })
    // Under the full sheet: the new widget takes its (still closed) place at
    // the top of the grid and the oldest leaves from past the crop
    await a.snap({ made: [...Array(n + 1).keys()].slice(-2), landed: false })
    a.put({ sheet: 'down' })
    await a.wait(520)
    a.mark('land')
    a.put({ landed: true })
    await a.wait(2300)
    // The sheet is off screen: set it up for the next sentence unseen
    await a.snap({ view: 'compose', typed: '', steps: 0, cur: (n + 1) % MAKES.length })
    await a.click('plus')
    a.put({ sheet: 'medium' })
    await a.wait(600)
  }
}

function Composer({ typed }: { typed: string }) {
  return (
    <div className="hx-composer">
      <Scan className="hx-composer__cam" size={20} strokeWidth={1.9} aria-hidden />
      <span className="hx-composer__text" data-empty={!typed || undefined}>
        {typed || 'A countdown to my flight on Dec 14…'}
        {typed && <span className="hx-caret" />}
      </span>
      <span className="hx-send" data-target="send" data-ready={!!typed || undefined}>
        <G name="up" size={17} />
      </span>
    </div>
  )
}

function Grid({ made, landed }: { made: number[]; landed: boolean }) {
  const newest = made[made.length - 1]
  return (
    <div className="hx-grid">
      {[...made].reverse().map((n) => (
        <Collapse key={n} open={n !== newest || landed} reveal="drop">
          <div className="hx-cell">
            <Widget spec={SPECS[MAKES[n % MAKES.length].key]} size="medium" u={1.75} />
          </div>
        </Collapse>
      ))}
      <div className="hx-cell hx-pair">
        <Widget spec={SPECS.water} u={1.75} />
        <Widget spec={SPECS.reading} u={1.75} />
      </div>
      <div className="hx-cell">
        <Widget spec={SPECS.bitcoin} size="medium" u={1.75} />
      </div>
    </div>
  )
}

/** Named frames, for checking the composition one beat at a time. */
export const FRAMES: Record<string, S> = {
  open: START,
  typed: { ...START, typed: MAKES[0].said },
  build: { ...START, sheet: 'large', view: 'build', typed: MAKES[0].said, steps: 1 },
  done: POSTER,
  home: { ...POSTER, sheet: 'down', made: [0], landed: true },
  later: { ...START, cur: 2, made: [0, 1], landed: true },
}

export default function HeroStage({ frame }: { frame?: S }) {
  return (
    <Stage<S>
      width={520}
      height={660}
      compact={{ below: 500, width: 358, height: 556 }}
      initial={frame ?? START}
      poster={frame ?? POSTER}
      script={frame ? undefined : script}
      cursor={{ at: { wide: { x: 470, y: 600 }, compact: { x: 340, y: 520 } }, style: 'touch' }}
      className="hx"
    >
      {(s, _rect, layout) => {
        const make = MAKES[s.cur]
        const spec = SPECS[make.key]
        return (
          <Phone width={layout === 'compact' ? 310 : 360} className="hx-phone">
            {/* Widgets, the app's home */}
            <div className="hx-app">
              <div className="hx-bar">
                <span className="hx-round">
                  <G name="gear" size={20} />
                </span>
                <span className="hx-round" data-target="plus">
                  <G name="plus" size={20} />
                </span>
              </div>
              <div className="hx-title">Widgets</div>
              <Grid made={s.made} landed={s.landed} />
            </div>

            <div className="hx-scrim" data-sheet={s.sheet} />

            {/* Make, presented as a sheet */}
            <div className="hx-sheet" data-sheet={s.sheet}>
              <span className="hx-grabber" />

              <div className="hx-compose" data-show={s.view === 'compose' || undefined}>
                <div className="hx-ask">
                  <div className="hx-ask__q">What should it show?</div>
                  <div className="hx-ask__s">Say it like you would tell a friend.</div>
                </div>
                <div className="hx-label">Describe it, or start from an idea</div>
                <div className="hx-chips">
                  <span className="hx-chip" style={{ ['--c' as string]: '#32ADE6' }}>
                    <G name="drop" size={15} className="hx-chip__icon" />
                    Water vessel
                  </span>
                  <span className="hx-chip" style={{ ['--c' as string]: '#A2845E' }}>
                    <G name="cup" size={15} className="hx-chip__icon" />
                    Coffee cup
                  </span>
                  <span className="hx-chip">
                    <G name="plane" size={15} className="hx-chip__icon" />
                    Tokyo boarding pass
                  </span>
                </div>
              </div>

              <div className="hx-make" data-show={s.view !== 'compose' || undefined}>
                <div className="hx-said">{make.said}</div>
                <div className="hx-made">
                  <div className="hx-stipple" data-done={s.view === 'done' || undefined} />
                  <div className="hx-result" data-done={s.view === 'done' || undefined}>
                    <Widget spec={spec} size="medium" u={1.75} />
                  </div>
                </div>
                <div className="hx-lane">
                  <div className="hx-steps" data-hide={s.view === 'done' || undefined}>
                    {STEPS.map((label, i) => (
                      <div key={label} className="hx-step" data-todo={s.steps < i || undefined}>
                        <Check on={s.steps > i} pending={s.view === 'build' && s.steps === i} size={22} />
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="hx-ready" data-show={s.view === 'done' || undefined}>
                    <div className="hx-ready__title">{spec.title} is ready.</div>
                    <div className="hx-ready__body">Now let it live on your Home Screen.</div>
                    <span className="hx-ink" data-target="add">
                      Add to Home Screen
                    </span>
                    <span className="hx-quiet">Change something first</span>
                  </div>
                </div>
              </div>
            </div>

            {/* The box rides on the keyboard */}
            <div className="hx-dock" data-up={s.sheet === 'medium' || undefined}>
              <Composer typed={s.typed} />
              <Keyboard typed={s.typed} suggestions={make.suggest} />
            </div>
          </Phone>
        )
      }}
    </Stage>
  )
}
