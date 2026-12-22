import {tsReadings} from '../../ts/course.ts'
import {tsLabs, tsCases, tsVariableStory} from '../../ts/labs.ts'
import type {Pack} from '../pack.ts'

export default {readings: tsReadings, workshops: tsLabs, cases: tsCases, story: tsVariableStory} satisfies Pack as Pack
