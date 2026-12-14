import {Composition} from 'remotion'
import {Promo, PROMO_FRAMES} from './Promo'
import './lib'

export const RemotionRoot: React.FC = () => (
  <Composition id="CodeSketchPromo" component={Promo} durationInFrames={PROMO_FRAMES} fps={30} width={1920} height={1080} />
)
