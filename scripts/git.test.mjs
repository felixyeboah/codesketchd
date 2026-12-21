import test from 'node:test'
import assert from 'node:assert/strict'
import {gitLessons} from '../src/git/catalog.ts'
import {foundations} from '../src/git/foundations.ts'
import {teamwork} from '../src/git/teamwork.ts'
import {delivery} from '../src/git/delivery.ts'

const data = [foundations, teamwork, delivery]
const studies = Object.assign({}, ...data)

test('every Git route has exactly one study and a unique progress key', () => {
  const ids = gitLessons.map(l => l.id)
  assert.equal(ids.length, new Set(ids).size)
  assert.deepEqual(data.flatMap(Object.keys).sort(), ids.sort())
})

for (const lesson of gitLessons) {
  test(lesson.id + ' pairs each example with a result and gives feedback for every decision', () => {
    const study = studies[lesson.id]
    assert.equal(study.results.length, lesson.steps.length)
    assert.equal(study.map.length, 3)
    assert.equal(new Set(study.map.map(([label]) => label)).size, 3)
    assert(study.rounds.length >= 2)
    for (const {actions} of study.rounds) {
      assert.equal(actions.length, 3)
      assert.equal(new Set(actions.map(([label]) => label)).size, 3)
      for (const [, feedback] of actions) assert(feedback.trim())
    }
    assert(lesson.choices[lesson.answer])
    assert.equal(study.checks.length, 2)
    for (const [, right, b, c, why] of study.checks) {
      assert.equal(new Set([right, b, c]).size, 3)
      assert(why.trim())
    }
    function checkText(value) {
      if (typeof value === 'string') {
        assert(value.trim())
        assert.equal(value.split('`').length % 2, 1, 'Unpaired inline code in ' + value)
      } else Object.values(value).forEach(checkText)
    }
    checkText(study)
  })
}
