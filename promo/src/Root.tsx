import {Composition} from 'remotion'
import {PromoV2, PROMO_V2_FRAMES} from './PromoV2'
import {Promo, PROMO_FRAMES} from './Promo'
import './lib'

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="CodeSketchPromo" component={PromoV2} durationInFrames={PROMO_V2_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="CodeSketchPromoV1" component={Promo} durationInFrames={PROMO_FRAMES} fps={30} width={1920} height={1080} />
  </>
)
