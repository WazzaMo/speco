import { dialog, ipcMain } from 'electron'
import { IPC_CHANNELS } from '@shared/ipc-channels'
import type { WorkingDirectoryService } from '../fs/working-directory'

export function registerIpcHandlers(workingDirectory: WorkingDirectoryService): void {
  ipcMain.handle(IPC_CHANNELS.OPEN_DIRECTORY, async () => {
    const result = await dialog.showOpenDialog({
      properties: ['openDirectory']
    })

    if (result.canceled || result.filePaths.length === 0) {
      return null
    }

    const directoryPath = result.filePaths[0]
    workingDirectory.setWorkingDirectory(directoryPath)

    return {
      workingDirectory: directoryPath,
      tree: await workingDirectory.listFiles()
    }
  })

  ipcMain.handle(IPC_CHANNELS.LIST_FILES, async () => {
    return workingDirectory.listFiles()
  })

  ipcMain.handle(IPC_CHANNELS.READ_FILE, async (_event, relativePath: string) => {
    const content = await workingDirectory.readFile(relativePath)

    return {
      path: relativePath,
      content
    }
  })

  ipcMain.handle(
    IPC_CHANNELS.WRITE_FILE,
    async (_event, relativePath: string, content: string) => {
      await workingDirectory.writeFile(relativePath, content)
    }
  )

  ipcMain.handle(IPC_CHANNELS.CREATE_FILE, async (_event, name: string) => {
    return workingDirectory.createFile(name)
  })
}
