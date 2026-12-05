import { createRoot } from 'react-dom/client'
import HeroStage, { FRAMES } from './HeroStage'

// Dev only: every named frame side by side, wide and compact.
createRoot(document.getElementById('frames')!).render(
  <>
    {Object.entries(FRAMES).map(([name, frame]) => (
      <figure key={name} data-frame={name}>
        <div className="wide">
          <HeroStage frame={frame} />
        </div>
        <div className="compact">
          <HeroStage frame={frame} />
        </div>
        <figcaption>{name}</figcaption>
      </figure>
    ))}
  </>,
)
