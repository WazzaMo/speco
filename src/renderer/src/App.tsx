import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import { useState } from 'react'
import { AppToolbar } from './components/AppToolbar'
import { EditorPane } from './components/EditorPane'
import { FileExplorer } from './components/FileExplorer'
import { NewFileDialog } from './components/NewFileDialog'
import { PreviewPane } from './components/PreviewPane'
import { useDebouncedValue } from './hooks/useDebouncedValue'
import { useWorkingDirectory } from './hooks/useWorkingDirectory'

export default function App() {
  const [showPreview, setShowPreview] = useState(true)
  const [newFileOpen, setNewFileOpen] = useState(false)

  const {
    workingDirectory,
    tree,
    selectedPath,
    document,
    isLoading,
    isDirty,
    error,
    openDirectory,
    selectFile,
    updateContent,
    saveDocument,
    createFile
  } = useWorkingDirectory()

  const previewContent = useDebouncedValue(document?.content ?? '', 300)

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppToolbar
        workingDirectory={workingDirectory}
        isLoading={isLoading}
        isDirty={isDirty}
        showPreview={showPreview}
        onOpenDirectory={() => void openDirectory()}
        onNewFile={() => setNewFileOpen(true)}
        onSave={() => void saveDocument()}
        onTogglePreview={() => setShowPreview((current) => !current)}
      />

      {error ? (
        <Alert severity="error" sx={{ borderRadius: 0 }}>
          {error}
        </Alert>
      ) : null}

      <Box sx={{ flex: 1, display: 'flex', minHeight: 0 }}>
        <FileExplorer
          tree={tree}
          selectedPath={selectedPath}
          onSelectFile={(path) => void selectFile(path)}
        />

        <EditorPane
          filePath={document?.path ?? null}
          content={document?.content ?? ''}
          onChange={updateContent}
        />

        {showPreview ? <PreviewPane content={previewContent} /> : null}
      </Box>

      <NewFileDialog
        open={newFileOpen}
        onClose={() => setNewFileOpen(false)}
        onCreate={createFile}
      />
    </Box>
  )
}
