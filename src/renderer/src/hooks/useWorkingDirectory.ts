import { useCallback, useEffect, useState } from 'react'
import type { FileTreeNode } from '@shared/types/files'

export interface EditorDocument {
  path: string
  content: string
  savedContent: string
}

export interface WorkingDirectoryState {
  workingDirectory: string | null
  tree: FileTreeNode[]
  selectedPath: string | null
  document: EditorDocument | null
  isLoading: boolean
  error: string | null
}

const initialState: WorkingDirectoryState = {
  workingDirectory: null,
  tree: [],
  selectedPath: null,
  document: null,
  isLoading: false,
  error: null
}

export function useWorkingDirectory() {
  const [state, setState] = useState<WorkingDirectoryState>(initialState)

  const setError = useCallback((error: string | null) => {
    setState((current) => ({ ...current, error }))
  }, [])

  const refreshTree = useCallback(async () => {
    const tree = await window.speco.listFiles()
    setState((current) => ({ ...current, tree }))
  }, [])

  const openDirectory = useCallback(async () => {
    setState((current) => ({ ...current, isLoading: true, error: null }))

    try {
      const result = await window.speco.openDirectory()

      if (!result) {
        setState((current) => ({ ...current, isLoading: false }))
        return
      }

      setState((current) => ({
        ...current,
        workingDirectory: result.workingDirectory,
        tree: result.tree,
        selectedPath: null,
        document: null,
        isLoading: false
      }))
    } catch (error) {
      setState((current) => ({
        ...current,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Failed to open directory'
      }))
    }
  }, [])

  const selectFile = useCallback(
    async (path: string) => {
      if (
        state.document &&
        state.document.content !== state.document.savedContent &&
        !window.confirm('Discard unsaved changes?')
      ) {
        return
      }

      setState((current) => ({ ...current, isLoading: true, error: null }))

      try {
        const result = await window.speco.readFile(path)

        setState((current) => ({
          ...current,
          selectedPath: result.path,
          document: {
            path: result.path,
            content: result.content,
            savedContent: result.content
          },
          isLoading: false
        }))
      } catch (error) {
        setState((current) => ({
          ...current,
          isLoading: false,
          error: error instanceof Error ? error.message : 'Failed to read file'
        }))
      }
    },
    [state.document]
  )

  const updateContent = useCallback((content: string) => {
    setState((current) => {
      if (!current.document) {
        return current
      }

      return {
        ...current,
        document: {
          ...current.document,
          content
        }
      }
    })
  }, [])

  const saveDocument = useCallback(async () => {
    if (!state.document) {
      return
    }

    setState((current) => ({ ...current, isLoading: true, error: null }))

    try {
      await window.speco.writeFile(state.document.path, state.document.content)

      setState((current) => {
        if (!current.document) {
          return { ...current, isLoading: false }
        }

        return {
          ...current,
          document: {
            ...current.document,
            savedContent: current.document.content
          },
          isLoading: false
        }
      })

      await refreshTree()
    } catch (error) {
      setState((current) => ({
        ...current,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Failed to save file'
      }))
    }
  }, [refreshTree, state.document])

  const createFile = useCallback(
    async (name: string) => {
      if (
        state.document &&
        state.document.content !== state.document.savedContent &&
        !window.confirm('Discard unsaved changes?')
      ) {
        return false
      }

      setState((current) => ({ ...current, isLoading: true, error: null }))

      try {
        const result = await window.speco.createFile(name)
        const tree = await window.speco.listFiles()

        setState((current) => ({
          ...current,
          tree,
          selectedPath: result.path,
          document: {
            path: result.path,
            content: result.content,
            savedContent: result.content
          },
          isLoading: false
        }))

        return true
      } catch (error) {
        setState((current) => ({
          ...current,
          isLoading: false,
          error: error instanceof Error ? error.message : 'Failed to create file'
        }))

        return false
      }
    },
    [state.document]
  )

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
        event.preventDefault()
        void saveDocument()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [saveDocument])

  return {
    ...state,
    isDirty: state.document
      ? state.document.content !== state.document.savedContent
      : false,
    openDirectory,
    selectFile,
    updateContent,
    saveDocument,
    createFile,
    refreshTree,
    setError
  }
}
