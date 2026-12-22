import {jsReadings} from '../../js/course.ts'
import {jsLabs, jsCases, jsVariableStory} from '../../js/labs.ts'
import type {Pack} from '../pack.ts'

export default {readings: jsReadings, workshops: jsLabs, cases: jsCases, story: jsVariableStory} satisfies Pack as Pack
