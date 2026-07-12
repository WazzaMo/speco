import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import TextField from '@mui/material/TextField'
import { useState } from 'react'

interface NewFileDialogProps {
  open: boolean
  onClose: () => void
  onCreate: (name: string) => Promise<boolean>
}

export function NewFileDialog({ open, onClose, onCreate }: NewFileDialogProps) {
  const [name, setName] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleClose = () => {
    setName('')
    setError(null)
    onClose()
  }

  const handleCreate = async () => {
    setError(null)
    const created = await onCreate(name)

    if (created) {
      handleClose()
    }
  }

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
      <DialogTitle>Create markdown file</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          label="File name"
          placeholder="my-note"
          fullWidth
          value={name}
          onChange={(event) => setName(event.target.value)}
          helperText={error ?? 'The .md extension is added automatically if omitted.'}
          error={Boolean(error)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button onClick={() => void handleCreate()} variant="contained" disabled={!name.trim()}>
          Create
        </Button>
      </DialogActions>
    </Dialog>
  )
}
