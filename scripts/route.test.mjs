import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {describeRoute, languageIds, sectionIds} from '../src/route.ts'

test('every course is labelled, not reported as not-found', () => {
  for (const id of languageIds) {
    assert.deepEqual(describeRoute('/'+id), {language: id, page: 'home'})
    assert.deepEqual(describeRoute(`/${id}/lesson/1.2/quiz`), {language: id, page: 'lesson', lesson: '1.2'})
  }
  for (const id of sectionIds) assert.deepEqual(describeRoute('/'+id), {page: id, course: id})
})

test('section topics, hubs and unknown addresses', () => {
  assert.deepEqual(describeRoute('/'), {page: 'languages'})
  assert.deepEqual(describeRoute('/progress'), {page: 'progress-hub'})
  assert.deepEqual(describeRoute('/git/staging/'), {page: 'git', course: 'git', topic: 'staging'})
  assert.deepEqual(describeRoute('/databases/sql/1.1'), {page: 'databases', course: 'databases', topic: 'sql/1.1'})
  assert.deepEqual(describeRoute('/nope'), {page: 'not-found'})
})

test('in-app links cover every known section', () => {
  const source = readFileSync(new URL('../src/main.tsx', import.meta.url), 'utf8')
  const pattern = source.match(/const appPath = \/(.*)\/\n/)[1]
  for (const id of [...languageIds, ...sectionIds, 'progress']) assert.match('/'+id, new RegExp(pattern), id)
})
