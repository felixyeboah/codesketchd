import {goCourse} from '../../course.ts'
import {goBugs} from '../../more/bugs.ts'
import {goCases} from '../cases.ts'
import {earlyGo} from '../earlyGo.ts'
import {laterGo} from '../laterGo.ts'
import {earlyLabs} from '../earlyLabs.ts'
import {laterLabs} from '../laterLabs.ts'
import {goExperiments} from '../experiments.ts'
import {included} from '../included.ts'
import {linesGoFirst} from '../linesGoFirst.ts'
import {linesGoLast} from '../linesGoLast.ts'
import {whyGoFirst} from '../whyGoFirst.ts'
import {whyGoLast} from '../whyGoLast.ts'
import {goStory} from '../variables.ts'
import type {Pack} from '../pack.ts'

export default {
  readings: {...earlyGo, ...laterGo, ...included(goCourse.lessons)},
  workshops: {...earlyLabs, ...laterLabs, ...goBugs}, cases: goCases, story: goStory, experiments: goExperiments,
  lines: lesson => lesson.chapter < 8 ? linesGoFirst : linesGoLast,
  why: lesson => lesson.chapter < 8 ? whyGoFirst : whyGoLast,
} satisfies Pack as Pack
