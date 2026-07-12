import FolderOpenIcon from '@mui/icons-material/FolderOpen'
import NoteAddIcon from '@mui/icons-material/NoteAdd'
import SaveIcon from '@mui/icons-material/Save'
import VisibilityIcon from '@mui/icons-material/Visibility'
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff'
import AppBar from '@mui/material/AppBar'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'

interface AppToolbarProps {
  workingDirectory: string | null
  isLoading: boolean
  isDirty: boolean
  showPreview: boolean
  onOpenDirectory: () => void
  onNewFile: () => void
  onSave: () => void
  onTogglePreview: () => void
}

export function AppToolbar({
  workingDirectory,
  isLoading,
  isDirty,
  showPreview,
  onOpenDirectory,
  onNewFile,
  onSave,
  onTogglePreview
}: AppToolbarProps) {
  return (
    <AppBar position="static" elevation={1}>
      <Toolbar sx={{ gap: 1 }}>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Speco
        </Typography>

        <Button
          color="inherit"
          startIcon={<FolderOpenIcon />}
          onClick={onOpenDirectory}
          disabled={isLoading}
        >
          Open folder
        </Button>

        <Button
          color="inherit"
          startIcon={<NoteAddIcon />}
          onClick={onNewFile}
          disabled={isLoading || !workingDirectory}
        >
          New file
        </Button>

        <Button
          color="inherit"
          startIcon={<SaveIcon />}
          onClick={onSave}
          disabled={isLoading || !isDirty}
        >
          Save
        </Button>

        <Button
          color="inherit"
          startIcon={showPreview ? <VisibilityOffIcon /> : <VisibilityIcon />}
          onClick={onTogglePreview}
        >
          {showPreview ? 'Hide preview' : 'Show preview'}
        </Button>

        {isLoading ? <CircularProgress size={20} color="inherit" /> : null}
      </Toolbar>

      {workingDirectory ? (
        <Toolbar variant="dense" sx={{ minHeight: 36, opacity: 0.9 }}>
          <Typography variant="caption" noWrap>
            {workingDirectory}
            {isDirty ? ' • Unsaved changes' : ''}
          </Typography>
        </Toolbar>
      ) : null}
    </AppBar>
  )
}
