import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import ReactMarkdown from 'react-markdown'

interface PreviewPaneProps {
  content: string
}

export function PreviewPane({ content }: PreviewPaneProps) {
  return (
    <Box
      sx={{
        width: '42%',
        borderLeft: 1,
        borderColor: 'divider',
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0
      }}
    >
      <Box sx={{ px: 2, py: 1.5, borderBottom: 1, borderColor: 'divider' }}>
        <Typography variant="subtitle2">Preview</Typography>
      </Box>

      <Box
        sx={{
          flex: 1,
          overflow: 'auto',
          px: 3,
          py: 2,
          '& h1, & h2, & h3': { mt: 2, mb: 1 },
          '& p': { mb: 1.5 },
          '& pre': {
            bgcolor: 'grey.100',
            p: 1.5,
            borderRadius: 1,
            overflow: 'auto'
          },
          '& code': { fontFamily: 'monospace' }
        }}
      >
        {content ? (
          <ReactMarkdown>{content}</ReactMarkdown>
        ) : (
          <Typography variant="body2" color="text.secondary">
            Preview will appear here as you write.
          </Typography>
        )}
      </Box>
    </Box>
  )
}
