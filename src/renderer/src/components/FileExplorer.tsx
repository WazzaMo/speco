import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import DescriptionIcon from '@mui/icons-material/Description'
import FolderIcon from '@mui/icons-material/Folder'
import Box from '@mui/material/Box'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Typography from '@mui/material/Typography'
import type { FileTreeNode } from '@shared/types/files'

interface FileExplorerProps {
  tree: FileTreeNode[]
  selectedPath: string | null
  onSelectFile: (path: string) => void
}

function FileTreeItem({
  node,
  selectedPath,
  onSelectFile,
  depth
}: {
  node: FileTreeNode
  selectedPath: string | null
  onSelectFile: (path: string) => void
  depth: number
}) {
  if (node.type === 'directory') {
    return (
      <Box>
        <ListItemButton sx={{ pl: 2 + depth * 2 }} disabled>
          <ListItemIcon sx={{ minWidth: 32 }}>
            <FolderIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary={node.name} />
        </ListItemButton>

        {node.children?.map((child) => (
          <FileTreeItem
            key={child.path}
            node={child}
            selectedPath={selectedPath}
            onSelectFile={onSelectFile}
            depth={depth + 1}
          />
        ))}
      </Box>
    )
  }

  const isMarkdown = node.name.endsWith('.md')
  const isSelected = selectedPath === node.path

  return (
    <ListItemButton
      selected={isSelected}
      sx={{ pl: 2 + depth * 2 }}
      onClick={() => {
        if (isMarkdown) {
          onSelectFile(node.path)
        }
      }}
      disabled={!isMarkdown}
    >
      <ListItemIcon sx={{ minWidth: 32 }}>
        {isMarkdown ? <DescriptionIcon fontSize="small" /> : <ChevronRightIcon fontSize="small" />}
      </ListItemIcon>
      <ListItemText primary={node.name} />
    </ListItemButton>
  )
}

export function FileExplorer({ tree, selectedPath, onSelectFile }: FileExplorerProps) {
  return (
    <Box
      sx={{
        width: 280,
        borderRight: 1,
        borderColor: 'divider',
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0
      }}
    >
      <Box sx={{ px: 2, py: 1.5, borderBottom: 1, borderColor: 'divider' }}>
        <Typography variant="subtitle2">Explorer</Typography>
      </Box>

      <List dense sx={{ overflow: 'auto', flex: 1, py: 0 }}>
        {tree.length === 0 ? (
          <Box sx={{ px: 2, py: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Open a folder to browse markdown files.
            </Typography>
          </Box>
        ) : (
          tree.map((node) => (
            <FileTreeItem
              key={node.path}
              node={node}
              selectedPath={selectedPath}
              onSelectFile={onSelectFile}
              depth={0}
            />
          ))
        )}
      </List>
    </Box>
  )
}
