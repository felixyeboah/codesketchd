import {languageInfo} from '../languageInfo.ts'
import {webCourse} from '../web/course.ts'
import * as terms from '../web/terms.ts'

export default {...languageInfo['html-css'], ...webCourse, ...terms}
