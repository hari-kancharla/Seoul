import { Editor } from '@tiptap/core'
import { Image } from '@tiptap/extension-image'
import { TaskItem, TaskList } from '@tiptap/extension-list'
import { TableKit } from '@tiptap/extension-table'
import { Markdown } from '@tiptap/markdown'
import StarterKit from '@tiptap/starter-kit'

export type NoteResult = { name: string, input: string, output: string, again: string, error?: string }

declare global {
  interface Window {
    __notes?: NoteResult[]
  }
}

const files = import.meta.glob<string>('../../fixtures/notes/*.md', { query: '?raw', import: 'default', eager: true })

function roundTrip(markdown: string): string {
  const element = document.createElement('div')
  document.body.append(element)
  const editor = new Editor({
    element,
    extensions: [StarterKit, TaskList, TaskItem.configure({ nested: true }), Image, TableKit, Markdown],
    content: markdown,
    contentType: 'markdown',
  })
  const out = editor.getMarkdown()
  editor.destroy()
  element.remove()
  return out
}

const results: NoteResult[] = []
for (const [path, input] of Object.entries(files).sort(([a], [b]) => a.localeCompare(b))) {
  const name = path.split('/').pop() ?? path
  try {
    const output = roundTrip(input)
    results.push({ name, input, output, again: roundTrip(output) })
  } catch (error) {
    results.push({ name, input, output: '', again: '', error: String(error) })
  }
}
window.__notes = results
