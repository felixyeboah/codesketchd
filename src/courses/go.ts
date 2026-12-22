import {languageInfo} from '../languageInfo.ts'
import {goCourse} from '../course.ts'
import * as terms from '../terms.ts'

export default {...languageInfo.go, ...goCourse, ...terms}
