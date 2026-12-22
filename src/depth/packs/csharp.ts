import {csharpReadings} from '../../csharp/course.ts'
import {csharpLabs, csharpCases, csharpVariableStory} from '../../csharp/labs.ts'
import type {Pack} from '../pack.ts'

export default {readings: csharpReadings, workshops: csharpLabs, cases: csharpCases, story: csharpVariableStory} satisfies Pack as Pack
