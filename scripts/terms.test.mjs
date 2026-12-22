import {test} from 'node:test'
import assert from 'node:assert/strict'
import {termPositions} from '../src/termPositions.ts'
import {lessons} from '../src/course.ts'
import '../src/languages.ts' // registers every glossary
import {loadParser} from '../src/parserLoader.ts'
import {languageIds} from '../src/route.ts'
await Promise.all(languageIds.map(loadParser))
import {terms} from '../src/terms.ts'

test('the two-greeting lesson highlights both print calls, the import and paired punctuation', () => {
  const src = lessons.find(l => l.id === '1.2').code
  const hits = termPositions(src)
  const lines = word => hits.get(word).map(([s])=>src.slice(0,s.from).split('\n').length)
  assert.deepEqual(lines('main'),[1,5])
  assert.deepEqual(lines('import'),[3])
  assert.deepEqual(lines('fmt'),[3,6,7])
  assert.deepEqual(lines('Println'),[6,7])
  assert.deepEqual(lines('.'),[6,7])
  assert.deepEqual(lines('""'),[3,6,7])
  assert.deepEqual(lines('()'),[5,6,7])
  assert.equal(hits.get('{}').length,1)
  assert.equal(hits.get('{}')[0][1].from,src.lastIndexOf('}'))
})

test('ignore substrings, comments, quotes, escapes and decimal dots',()=>{
  const code = 'package main\n// Println and main\nfunc main(){\n' +
    'mainland := "a\\"fmt.Println"\n/* fmt.Println() */\nx := 1.25\n' +
    'fmt.Println(\u0060main\u0060, \'é\', "🙂")\n}'
  const index = termPositions(code)
  assert.deepEqual(index.get('Println'),[[{from:code.lastIndexOf('Println'),to:code.lastIndexOf('Println')+7}]])
  assert.equal(index.get('main').length,2)
  assert.equal(index.get('.').length,1)
  assert.equal(index.get('fmt').length,1)
  assert.equal(index.get('()').length,2)
  for (const key of ['""', "''", '``', '/* */']) {
    assert.equal(index.get(key)[0].length,2)
  }
  assert.equal(index.get('""').length,2)
})

test('nested delimiters keep their partner and edited code gets fresh positions',()=>{
  const code = 'package main\nfunc main(){ fmt.Println(len([]string{"Hi"})) }'
  const outer = termPositions(code).get('()')[1]
  assert.equal(code.slice(outer[0].from,outer[1].to),'(len([]string{"Hi"}))')
  const edited = '// 🙂\n'+code.replace('Println','Printf')
  const index = termPositions(edited)
  assert(!index.has('Println'))
  assert.equal(index.get('Printf')[0][0].from,edited.indexOf('Printf'))
  assert.equal(termPositions('').size,0)
})

test('every lesson generates real in-bounds matches, including both halves of pairs',()=>{
  for(const l of lessons){
    const index=termPositions(l.code)
    assert(index.has('package') && index.has('func'), l.id)
    for(const [term, occurrences] of index){
      assert(terms.has(term), term)
      for(const parts of occurrences){
        const combined=parts.map(({from,to})=>{
          assert(from>=0 && to>from && to<=l.code.length)
          return l.code.slice(from,to)
        }).join('')
        assert.equal(combined,term.replace(' ',''),l.id+' '+term)
      }
    }
  }
})

import {rustCourse} from '../src/rust/course.ts'
import {terms as rustTerms} from '../src/rust/terms.ts'
import {hrefFor, parseRoute, legacyPath} from '../src/course.ts'

test('every course lives under its own path and old hash links still resolve',()=>{
  assert.equal(parseRoute('/').page,'languages')
  assert.equal(hrefFor('go','lesson/1.2'),'/go/lesson/1.2')
  assert.equal(hrefFor('rust','lesson/1.2'),'/rust/lesson/1.2')
  assert.equal(legacyPath('#lesson/1.2'),'/go/lesson/1.2')
  assert.equal(legacyPath('#rust/chapter/3'),'/rust/chapter/3')
  assert.equal(legacyPath('#python'),'/python')
  assert.equal(legacyPath('#html-css/lesson/1.1'),'/html-css/lesson/1.1')
  assert.equal(legacyPath('#javascript/lesson/1.1'),'/javascript/lesson/1.1')
  assert.equal(legacyPath('#typescript/lesson/1.1'),'/typescript/lesson/1.1')
  assert.equal(legacyPath('#csharp/lesson/1.1'),'/csharp/lesson/1.1')
  assert.equal(legacyPath('#cpp/lesson/1.1'),'/cpp/lesson/1.1')
  assert.equal(legacyPath('#zig/lesson/1.1'),'/zig/lesson/1.1')
  assert.equal(legacyPath('#languages'),'/')
  for(const language of ['go','rust','python','html-css','javascript','typescript','csharp','cpp','zig']){
    assert.equal(parseRoute(hrefFor(language)).page,'home')
    for(const page of ['chapter','lesson','playground','progress','reference','bookmarks','path']){
      assert.deepEqual(parseRoute(hrefFor(language,page+'/1.2')),{language,page,param:'1.2'})
    }
  }
})

test('Rust macro calls, ranges and methods skip comments and string contents',()=>{
  const src='fn main() { // println!("hi")\nlet count = 2; for i in 1..=count { println!("println! {}", i); } println!("{}", "abc".chars().count()); }'
  const hits = termPositions(src, 'rust')
  assert.equal(hits.get('println!').length,2)
  assert.equal(hits.get('count').length,1)
  assert.equal(hits.get('..=').length,1)
  assert.equal(hits.get('{}').length,2)
  assert(!hits.has('!'))
  assert(!hits.has('func'))
})

test('all Rust lessons have definitions and correct marks',()=>{
  assert.equal(rustCourse.lessons.length,75)
  for (const lesson of rustCourse.lessons) {
    const index=termPositions(lesson.code,'rust')
    assert(index.has('fn') && index.has('main') && index.has(lesson.code.includes('println!')?'println!':'print!'),lesson.id)
    for (const [word,hits] of index) {
      assert(rustTerms.has(word),word)
      for(const hit of hits) assert.equal(hit.map(s=>lesson.code.slice(s.from,s.to)).join(''),word.replace(' ',''),lesson.id)
    }
  }
})

test('the Rust first binding is distinct from a slice method',()=>{
  const code='fn main(){let first = 7; println!("{first}"); let item = [1].first();}'
  const hits=termPositions(code,'rust').get('first')
  assert.equal(hits.length,1)
  assert.equal(hits[0][0].from,code.indexOf('first()'))
})

import {pythonCourse} from '../src/python/course.ts'
import {terms as pythonTerms} from '../src/python/terms.ts'

test('Python glossary entries match source and distinguish floor division from a comment',()=>{
  const code='print("eggs") # print(7)\nprint(7 // 2)'
  const terms=termPositions(code,'python')
  assert.equal(terms.get('print').length,2)
  assert.equal(terms.get('//').length,1)
  assert.equal(terms.get('#').length,1)
  for(const lesson of pythonCourse.lessons){
    const positions=termPositions(lesson.code,'python')
    assert(positions.size>0,lesson.id)
    for(const [word,hits] of positions){
      assert(pythonTerms.has(word),lesson.id+' '+word)
      for(const hit of hits)assert.equal(hit.map(span=>lesson.code.slice(span.from,span.to)).join(''),word)
    }
  }
})

import {webCourse} from '../src/web/course.ts'
import {terms as webTerms} from '../src/web/terms.ts'

test('HTML & CSS glossary entries match source tags, attributes, properties and comments',()=>{
  const code='<!-- banner -->\n<style>\n/* card */\n.card { display: flex; gap: 1rem; }\n</style>\n<h1 class="card">Hello!</h1>'
  const hits=termPositions(code,'html-css')
  assert.equal(hits.get('<!-- -->').length,1)
  assert.equal(hits.get('/* */').length,1)
  assert.equal(hits.get('display').length,1)
  assert.equal(hits.get('flex').length,1)
  assert.equal(hits.get('h1').length,2)
  assert.equal(hits.get('class').length,1)
  for(const lesson of webCourse.lessons){
    const positions=termPositions(lesson.code,'html-css')
    assert(positions.size>0,lesson.id)
    for(const [word,list] of positions){
      assert(webTerms.has(word),lesson.id+' '+word)
      for(const hit of list){
        const joined=hit.map(span=>lesson.code.slice(span.from,span.to)).join('')
        assert(joined===word || joined===word.replace(' ',''),lesson.id+' '+word+' vs '+joined)
      }
    }
  }
})

import {jsCourse} from '../src/js/course.ts'
import {terms as jsTerms} from '../src/js/terms.ts'
import {tsCourse} from '../src/ts/course.ts'
import {terms as tsTerms} from '../src/ts/terms.ts'
import {csharpCourse} from '../src/csharp/course.ts'
import {terms as csharpTerms} from '../src/csharp/terms.ts'
import {cppCourse} from '../src/cpp/course.ts'
import {terms as cppTerms} from '../src/cpp/terms.ts'
import {zigCourse} from '../src/zig/course.ts'
import {terms as zigTerms} from '../src/zig/terms.ts'

test('JavaScript glossary entries match source across all 36 lessons',()=>{
  assert.equal(jsCourse.lessons.length,36)
  const sample='// console.log("skip")\nconst msg = `cups: ${2}`\nconsole.log(msg)'
  const hits=termPositions(sample,'javascript')
  assert.equal(hits.get('console').length,1)
  assert.equal(hits.get('const').length,1)
  assert.equal(hits.get('``').length,1)
  for(const lesson of jsCourse.lessons){
    const positions=termPositions(lesson.code,'javascript')
    assert(positions.size>0,lesson.id)
    for(const [word,list] of positions){
      assert(jsTerms.has(word),lesson.id+' '+word)
      for(const hit of list){
        const joined=hit.map(span=>lesson.code.slice(span.from,span.to)).join('')
        assert(joined===word || joined===word.replace(' ',''),lesson.id+' '+word+' vs '+joined)
      }
    }
  }
})

test('TypeScript glossary entries match source across all 36 lessons',()=>{
  assert.equal(tsCourse.lessons.length,36)
  const sample='interface Cup { name: string }\nconst cup: Cup = { name: "Tea" }\nconsole.log(cup.name)'
  const hits=termPositions(sample,'typescript')
  assert.equal(hits.get('interface').length,1)
  assert.equal(hits.get('string').length,1)
  assert.equal(hits.get('const').length,1)
  for(const lesson of tsCourse.lessons){
    const positions=termPositions(lesson.code,'typescript')
    assert(positions.size>0,lesson.id)
    for(const [word,list] of positions){
      assert(tsTerms.has(word),lesson.id+' '+word)
      for(const hit of list){
        const joined=hit.map(span=>lesson.code.slice(span.from,span.to)).join('')
        assert(joined===word || joined===word.replace(' ',''),lesson.id+' '+word+' vs '+joined)
      }
    }
  }
})

test('C# glossary entries match source across all 36 lessons',()=>{
  assert.equal(csharpCourse.lessons.length,36)
  const sample='using System;\n// Console.WriteLine("skip");\nvar cups = 2;\nConsole.WriteLine($"Tea: {cups}");'
  const hits=termPositions(sample,'csharp')
  assert.equal(hits.get('using').length,1)
  assert.equal(hits.get('var').length,1)
  assert.equal(hits.get('Console').length,1)
  assert.equal(hits.get('$""').length,1)
  for(const lesson of csharpCourse.lessons){
    const positions=termPositions(lesson.code,'csharp')
    assert(positions.size>0,lesson.id)
    for(const [word,list] of positions){
      assert(csharpTerms.has(word),lesson.id+' '+word)
      for(const hit of list){
        const joined=hit.map(span=>lesson.code.slice(span.from,span.to)).join('')
        assert(joined===word || joined===word.replace(' ',''),lesson.id+' '+word+' vs '+joined)
      }
    }
  }
})

test('C++ glossary entries match source across all 36 lessons',()=>{
  assert.equal(cppCourse.lessons.length,36)
  for(const lesson of cppCourse.lessons){
    const positions=termPositions(lesson.code,'cpp')
    assert(positions.size>0,lesson.id)
    for(const [word,list] of positions){
      assert(cppTerms.has(word),lesson.id+' '+word)
      for(const hit of list){
        const joined=hit.map(span=>lesson.code.slice(span.from,span.to)).join('')
        assert(joined===word || joined===word.replace(' ',''),lesson.id+' '+word+' vs '+joined)
      }
    }
  }
})

test('Zig glossary entries match source across all 36 lessons',()=>{
  assert.equal(zigCourse.lessons.length,36)
  for(const lesson of zigCourse.lessons){
    const positions=termPositions(lesson.code,'zig')
    assert(positions.size>0,lesson.id)
    for(const [word,list] of positions){
      assert(zigTerms.has(word),lesson.id+' '+word)
      for(const hit of list){
        const joined=hit.map(span=>lesson.code.slice(span.from,span.to)).join('')
        assert(joined===word || joined===word.replace(' ',''),lesson.id+' '+word+' vs '+joined)
      }
    }
  }
})
