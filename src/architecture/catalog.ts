import {archTiers, archTopics, type ArchTopic} from './topics'
import {archCapstones, archDeepStudies} from './deepStudies'

export {archTiers, archDeepStudies}
export const allArchTopics: ArchTopic[] = [...archTopics, ...archCapstones]

export function findAnyArchTopic(id?: string): ArchTopic | undefined {
  return allArchTopics.find(t => t.id === id)
}
