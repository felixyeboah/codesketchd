import {languageInfo} from '../languageInfo.ts'
import {csharpCourse} from '../csharp/course.ts'
import * as terms from '../csharp/terms.ts'

export default {...languageInfo.csharp, ...csharpCourse, ...terms}
