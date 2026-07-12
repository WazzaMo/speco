import fs from 'node:fs/promises'
import path from 'node:path'
import type { FileTreeNode } from '@shared/types/files'
import { normaliseMarkdownFileName, resolveWithinRoot } from './path-confinement'

const HIDDEN_DIR_NAMES = new Set(['.git', '.cursor', '.idea', '.vscode'])

export class WorkingDirectoryService {
  private workingDirectory: string | null = null

  getWorkingDirectory(): string | null {
    return this.workingDirectory
  }

  setWorkingDirectory(directoryPath: string): void {
    this.workingDirectory = path.resolve(directoryPath)
  }

  async listFiles(): Promise<FileTreeNode[]> {
    if (!this.workingDirectory) {
      return []
    }

    return this.buildTree(this.workingDirectory, '')
  }

  async readFile(relativePath: string): Promise<string> {
    const absolutePath = await this.resolveFilePath(relativePath)
    return fs.readFile(absolutePath, 'utf8')
  }

  async writeFile(relativePath: string, content: string): Promise<void> {
    const absolutePath = await this.resolveFilePath(relativePath)
    await fs.writeFile(absolutePath, content, 'utf8')
  }

  async createFile(name: string): Promise<{ path: string; content: string }> {
    if (!this.workingDirectory) {
      throw new Error('No working directory is open')
    }

    const fileName = normaliseMarkdownFileName(name)
    const absolutePath = resolveWithinRoot(this.workingDirectory, fileName)

    try {
      await fs.access(absolutePath)
      throw new Error(`File already exists: ${fileName}`)
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
        throw error
      }
    }

    await fs.writeFile(absolutePath, '', 'utf8')

    return {
      path: fileName,
      content: ''
    }
  }

  private async resolveFilePath(relativePath: string): Promise<string> {
    if (!this.workingDirectory) {
      throw new Error('No working directory is open')
    }

    const absolutePath = resolveWithinRoot(this.workingDirectory, relativePath)
    const stats = await fs.stat(absolutePath)

    if (stats.isDirectory()) {
      throw new Error(`Expected a file, got directory: ${relativePath}`)
    }

    return absolutePath
  }

  private async buildTree(absoluteDir: string, relativeDir: string): Promise<FileTreeNode[]> {
    const entries = await fs.readdir(absoluteDir, { withFileTypes: true })
    const nodes: FileTreeNode[] = []

    const sorted = entries.sort((left, right) => {
      if (left.isDirectory() && !right.isDirectory()) {
        return -1
      }

      if (!left.isDirectory() && right.isDirectory()) {
        return 1
      }

      return left.name.localeCompare(right.name)
    })

    for (const entry of sorted) {
      if (entry.name.startsWith('.') || HIDDEN_DIR_NAMES.has(entry.name)) {
        continue
      }

      const entryRelativePath = relativeDir ? path.join(relativeDir, entry.name) : entry.name
      const entryAbsolutePath = path.join(absoluteDir, entry.name)

      if (entry.isDirectory()) {
        const children = await this.buildTree(entryAbsolutePath, entryRelativePath)

        nodes.push({
          name: entry.name,
          path: entryRelativePath,
          type: 'directory',
          children
        })

        continue
      }

      nodes.push({
        name: entry.name,
        path: entryRelativePath,
        type: 'file'
      })
    }

    return nodes
  }
}
