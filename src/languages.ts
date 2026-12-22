// Every full course at once, for the build and the checks in scripts/. The browser loads
// one course at a time through courseLoader.ts.
import python from './courses/python.ts'
import go from './courses/go.ts'
import rust from './courses/rust.ts'
import html from './courses/html-css.ts'
import javascript from './courses/javascript.ts'
import typescript from './courses/typescript.ts'
import csharp from './courses/csharp.ts'
import cpp from './courses/cpp.ts'
import zig from './courses/zig.ts'
import {addCourse} from './courseLoader.ts'
import type {Language} from './route.ts'

export const languages = {python, go, rust, 'html-css': html, javascript, typescript, csharp, cpp, zig}

for (const [id, course] of Object.entries(languages)) addCourse(id as Language, course)
