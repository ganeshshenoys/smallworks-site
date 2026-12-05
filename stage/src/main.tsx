import { createRoot } from 'react-dom/client'
import HeroStage from './HeroStage'

const host = document.getElementById('hero-stage')
if (host) createRoot(host).render(<HeroStage />)
