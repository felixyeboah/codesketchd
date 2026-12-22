import {zigReadings} from '../../zig/course.ts'
import {zigLabs, zigCases, zigVariableStory} from '../../zig/labs.ts'
import type {Pack} from '../pack.ts'

export default {readings: zigReadings, workshops: zigLabs, cases: zigCases, story: zigVariableStory} satisfies Pack as Pack
