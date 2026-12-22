import {webReadings} from '../../web/course.ts'
import {webLabs, webCases, webVariableStory} from '../../web/labs.ts'
import type {Pack} from '../pack.ts'

export default {readings: webReadings, workshops: webLabs, cases: webCases, story: webVariableStory} satisfies Pack as Pack
