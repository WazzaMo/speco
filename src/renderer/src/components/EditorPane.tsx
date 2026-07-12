import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

interface EditorPaneProps {
  filePath: string | null
  content: string
  onChange: (content: string) => void
}

export function EditorPane({ filePath, content, onChange }: EditorPaneProps) {
  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minWidth: 0,
        minHeight: 0
      }}
    >
      <Box sx={{ px: 2, py: 1.5, borderBottom: 1, borderColor: 'divider' }}>
        <Typography variant="subtitle2">
          {filePath ? `Editor — ${filePath}` : 'Editor'}
        </Typography>
      </Box>

      {filePath ? (
        <TextField
          multiline
          fullWidth
          value={content}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Write markdown here..."
          sx={{
            flex: 1,
            '& .MuiInputBase-root': {
              height: '100%',
              alignItems: 'stretch',
              fontFamily: 'monospace',
              fontSize: 14
            },
            '& textarea': {
              height: '100% !important',
              overflow: 'auto !important',
              resize: 'none'
            }
          }}
        />
      ) : (
        <Box sx={{ p: 3 }}>
          <Typography variant="body2" color="text.secondary">
            Select or create a markdown file to start editing.
          </Typography>
        </Box>
      )}
    </Box>
  )
}
