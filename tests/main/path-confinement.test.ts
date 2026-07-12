import { describe, expect, it } from 'vitest'
import {
  isPathWithinRoot,
  normaliseMarkdownFileName,
  resolveWithinRoot
} from '../../src/main/fs/path-confinement'

describe('path confinement', () => {
  it('accepts paths within the working directory', () => {
    expect(isPathWithinRoot('/tmp/work', '/tmp/work/docs/note.md')).toBe(true)
    expect(isPathWithinRoot('/tmp/work', '/tmp/work')).toBe(true)
  })

  it('rejects paths that escape the working directory', () => {
    expect(isPathWithinRoot('/tmp/work', '/tmp/other/note.md')).toBe(false)
    expect(isPathWithinRoot('/tmp/work', '/tmp/work/../secret.md')).toBe(false)
  })

  it('resolves safe relative paths', () => {
    expect(resolveWithinRoot('/tmp/work', 'note.md')).toBe('/tmp/work/note.md')
  })

  it('throws when resolving an escaping path', () => {
    expect(() => resolveWithinRoot('/tmp/work', '../secret.md')).toThrow(
      /escapes working directory/
    )
  })
})

describe('normaliseMarkdownFileName', () => {
  it('appends .md when missing', () => {
    expect(normaliseMarkdownFileName('note')).toBe('note.md')
  })

  it('keeps an existing .md extension', () => {
    expect(normaliseMarkdownFileName('note.md')).toBe('note.md')
  })

  it('rejects empty names and path separators', () => {
    expect(() => normaliseMarkdownFileName('')).toThrow(/empty/)
    expect(() => normaliseMarkdownFileName('folder/note')).toThrow(/path separators/)
  })
})
