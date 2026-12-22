import {rustCourse} from '../../rust/course.ts'
import {rustBugs} from '../../more/bugs.ts'
import {rustCases} from '../cases.ts'
import {rust} from '../rust.ts'
import {rustLabs} from '../rustLabs.ts'
import {rustExperiments} from '../experiments.ts'
import {included} from '../included.ts'
import {linesRust} from '../linesRust.ts'
import {whyRust} from '../whyRust.ts'
import {rustStory} from '../variables.ts'
import type {Pack} from '../pack.ts'

export default {
  readings: {...rust, ...included(rustCourse.lessons)}, workshops: {...rustLabs, ...rustBugs},
  cases: rustCases, story: rustStory, experiments: rustExperiments, lines: () => linesRust, why: () => whyRust,
} satisfies Pack as Pack
