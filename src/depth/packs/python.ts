import {linesPython, pythonExperiments, pythonReadings, whyPython} from '../../python/course.ts'
import {pythonLabs} from '../../python/labs.ts'
import {pythonBugs} from '../../more/bugs.ts'
import {pythonCases} from '../cases.ts'
import {pythonStory} from '../variables.ts'
import type {Pack} from '../pack.ts'

export default {
  readings: pythonReadings, workshops: {...pythonLabs, ...pythonBugs}, cases: pythonCases, story: pythonStory,
  experiments: pythonExperiments, lines: () => linesPython, why: () => whyPython,
} satisfies Pack as Pack
