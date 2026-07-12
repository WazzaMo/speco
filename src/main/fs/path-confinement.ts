import path from 'node:path'

/**
 * Returns true when candidate resolves to root or a path nested under root.
 */
export function isPathWithinRoot(root: string, candidate: string): boolean {
  const resolvedRoot = path.resolve(root)
  const resolvedCandidate = path.resolve(candidate)
  const relative = path.relative(resolvedRoot, resolvedCandidate)

  return relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative))
}

/**
 * Resolves a relative path under root and rejects traversal escapes.
 */
export function resolveWithinRoot(root: string, relativePath: string): string {
  const resolvedRoot = path.resolve(root)
  const joined = path.resolve(resolvedRoot, relativePath)

  if (!isPathWithinRoot(resolvedRoot, joined)) {
    throw new Error(`Path escapes working directory: ${relativePath}`)
  }

  return joined
}

/**
 * Normalises a new file name and ensures a .md extension.
 */
export function normaliseMarkdownFileName(name: string): string {
  const trimmed = name.trim()

  if (!trimmed) {
    throw new Error('File name cannot be empty')
  }

  if (trimmed.includes('/') || trimmed.includes('\\')) {
    throw new Error('File name must not contain path separators')
  }

  return trimmed.endsWith('.md') ? trimmed : `${trimmed}.md`
}
