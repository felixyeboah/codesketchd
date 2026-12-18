import {Film, lengthFrames} from './film'
import {Composition} from 'remotion'
import {Promo, PROMO_FRAMES} from './Promo'
import {PromoV2, PROMO_V2_FRAMES} from './PromoV2'
import './lib'

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="CodeSketchInMotion" component={Film} durationInFrames={lengthFrames} fps={30} width={1920} height={1080} />
    <Composition id="CodeSketchPromo" component={Promo} durationInFrames={PROMO_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="CodeSketchPromoV2" component={PromoV2} durationInFrames={PROMO_V2_FRAMES} fps={30} width={1920} height={1080} />
  </>
)
