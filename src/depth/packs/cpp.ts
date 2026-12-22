import {cppReadings} from '../../cpp/course.ts'
import {cppLabs, cppCases, cppVariableStory} from '../../cpp/labs.ts'
import type {Pack} from '../pack.ts'

export default {readings: cppReadings, workshops: cppLabs, cases: cppCases, story: cppVariableStory} satisfies Pack as Pack
