import {goCourse} from './course.ts'
import {rustCourse} from './rust/course.ts'
import * as goTerms from './terms.ts'
import * as rustTerms from './rust/terms.ts'

import {pythonCourse} from './python/course.ts'
import * as pythonTerms from './python/terms.ts'
import {webCourse} from './web/course.ts'
import * as webTerms from './web/terms.ts'

export const languages = {
  python:{
    name:'Python',brand:'PythonSketch',mascot:'/snake.svg',file:'main.py',
    docs:'https://docs.python.org/3/tutorial/',reference:'https://docs.python.org/3/reference/',referenceName:'Python language reference',
    playground:'',install:'https://www.python.org/downloads/',setup:'1.3',
    example:'print("Hello!")',hints:'Try print, list, or def',searchHelp:'“loop”, “list” or “class”',
    ...pythonCourse,...pythonTerms
  },
  go: {
    name:'Go',brand:'GoSketch', mascot:'/gopher.svg', file:'main.go',
    docs:'https://go.dev/doc/', reference:'https://go.dev/ref/spec', referenceName:'Go specification',
    playground:'https://go.dev/play/', install:'https://go.dev/doc/install', setup:'1.6',
    example:'package main', hints:'Try :=, defer, or pointer', searchHelp:'“loops”, “slice” or “channels”',
    ...goCourse, ...goTerms
  },
  rust: {
    name:'Rust',brand:'RustSketch', mascot:'/crab.svg', file:'main.rs',
    docs:'https://doc.rust-lang.org/book/', reference:'https://doc.rust-lang.org/reference/', referenceName:'Rust Reference',
    playground:'https://play.rust-lang.org/', install:'https://doc.rust-lang.org/book/ch01-01-installation.html', setup:'1.5',
    example:'fn main() {}', hints:'Try mut, &, or ownership', searchHelp:'“borrow”, “vector” or “match”',
    ...rustCourse, ...rustTerms
  },
  'html-css': {
    name:'HTML & CSS',brand:'WebSketch', mascot:'/octopus.svg', file:'index.html',
    docs:'https://developer.mozilla.org/en-US/docs/Learn_web_development', reference:'https://developer.mozilla.org/en-US/docs/Web/HTML', referenceName:'MDN HTML & CSS reference',
    playground:'', install:'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Installing_software', setup:'1.3',
    example:'<h1>Hello, Web!</h1>', hints:'Try flex, grid, or padding', searchHelp:'“flex”, “grid” or “box model”',
    ...webCourse, ...webTerms
  },
}
