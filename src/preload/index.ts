import { contextBridge, ipcRenderer } from 'electron'
import { IPC_CHANNELS } from '@shared/ipc-channels'

const specoApi = {
  openDirectory: () => ipcRenderer.invoke(IPC_CHANNELS.OPEN_DIRECTORY),
  listFiles: () => ipcRenderer.invoke(IPC_CHANNELS.LIST_FILES),
  readFile: (path: string) => ipcRenderer.invoke(IPC_CHANNELS.READ_FILE, path),
  writeFile: (path: string, content: string) =>
    ipcRenderer.invoke(IPC_CHANNELS.WRITE_FILE, path, content),
  createFile: (name: string) => ipcRenderer.invoke(IPC_CHANNELS.CREATE_FILE, name)
}

contextBridge.exposeInMainWorld('speco', specoApi)
