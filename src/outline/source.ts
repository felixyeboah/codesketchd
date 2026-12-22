// Titles, summaries and counts for every course, computed from the full catalogs at build time.
// vite.config.ts serves the result as `virtual:outline`. Never import this file from the app:
// it pulls in every lesson on the site.
import {languages} from '../languages'
import {languageInfo} from '../languageInfo'
import {languageIds, type Language} from '../route'
import {chapterLab} from '../depth/workshops'
import {workshops} from '../depth/catalog'
import {allArchTopics} from '../architecture/catalog'
import {dbLessons, dbTopics} from '../databases/topics'
import {factoryModules, factoryTracks} from '../factories/catalog'
import {aiModules, aiTracks} from '../ai/catalog'
import {dsaModules, dsaTracks} from '../dsa/catalog'
import {securityModules, securityTracks} from '../security/catalog'
import {cloudModules, cloudTracks} from '../cloud/catalog'
import {gitLessons} from '../git/catalog'
import {PRACTICE_BANK} from '../practice/bank'

const names = (concepts: {name: string}[]) => concepts.map(c => c.name)

function language(id: Language) {
  const {chapters, chapterOrder, lessons} = languages[id]
  return {
    ...languageInfo[id], chapterOrder,
    chapters: chapters.map((c, i) => {
      const lab = chapterLab(id, i + 1, workshops[id])
      return {title: c.title, description: c.description, count: c.lessons.length,
        lab: lab ? {id: lab, title: workshops[id][lab]?.title ?? ''} : undefined}
    }),
    lessons: lessons.map(({id, title, idea, chapter, index}) => ({id, title, idea, chapter, index})),
  }
}

type Module = {id: string, step: string, title: string, shortTitle: string, subtitle: string, summary: string, concepts: {name: string}[]}
const module = (m: Module, label: string) => ({
  id: m.id, step: m.step, title: m.title, shortTitle: m.shortTitle, subtitle: m.subtitle, summary: m.summary, label, concepts: names(m.concepts),
})
const track = <Id extends string>({id, title, badge, description, highlights}: {id: Id, title: string, badge: string, description: string, highlights: string[]}) =>
  ({id, title, badge, description, highlights})

export const outline = {
  languages: Object.fromEntries(languageIds.map(id => [id, language(id)])) as Record<Language, ReturnType<typeof language>>,
  arch: allArchTopics.map(t => module(t, t.tierLabel)),
  databases: dbTopics.map(d => ({
    id: d.id, name: d.name, badge: d.badge, categoryLabel: d.categoryLabel, tagline: d.tagline,
    description: d.description, summary: d.summary, highlights: d.highlights,
    lessons: dbLessons[d.id].map(l => ({id: l.id, title: l.title, subtitle: l.subtitle, analogy: l.analogy, concepts: names(l.concepts)})),
  })),
  factories: {tracks: factoryTracks.map(track), modules: factoryModules.map(m => module(m, m.trackLabel))},
  ai: {tracks: aiTracks.map(track), modules: aiModules.map(m => module(m, m.trackLabel))},
  dsa: {tracks: dsaTracks.map(track), modules: dsaModules.map(m => module(m, m.trackLabel))},
  security: {tracks: securityTracks.map(track), modules: securityModules.map(m => module(m, m.trackLabel))},
  cloud: {tracks: cloudTracks.map(track), modules: cloudModules.map(m => module(m, m.trackLabel))},
  git: gitLessons.map(l => ({id: l.id, title: l.title, goal: l.goal, track: l.track, steps: l.steps.flat().join(' ')})),
  practiceIds: PRACTICE_BANK.map(q => q.id),
}
export type Outline = typeof outline
export type OutlineLesson = Outline['languages'][Language]['lessons'][number]
