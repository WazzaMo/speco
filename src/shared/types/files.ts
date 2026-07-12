export interface FileTreeNode {
  name: string
  path: string
  type: 'file' | 'directory'
  children?: FileTreeNode[]
}

export interface OpenDirectoryResult {
  workingDirectory: string
  tree: FileTreeNode[]
}

export interface ReadFileResult {
  path: string
  content: string
}

export interface WriteFileRequest {
  path: string
  content: string
}

export interface CreateFileRequest {
  name: string
}

export interface CreateFileResult {
  path: string
  content: string
}

export interface SpecoApi {
  openDirectory: () => Promise<OpenDirectoryResult | null>
  listFiles: () => Promise<FileTreeNode[]>
  readFile: (path: string) => Promise<ReadFileResult>
  writeFile: (path: string, content: string) => Promise<void>
  createFile: (name: string) => Promise<CreateFileResult>
}

declare global {
  interface Window {
    speco: SpecoApi
  }
}

export {}
