import {languageInfo} from '../languageInfo.ts'
import {rustCourse} from '../rust/course.ts'
import * as terms from '../rust/terms.ts'

export default {...languageInfo.rust, ...rustCourse, ...terms}
