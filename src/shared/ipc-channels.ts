export const IPC_CHANNELS = {
  OPEN_DIRECTORY: 'speco:open-directory',
  LIST_FILES: 'speco:list-files',
  READ_FILE: 'speco:read-file',
  WRITE_FILE: 'speco:write-file',
  CREATE_FILE: 'speco:create-file'
} as const

export type IpcChannel = (typeof IPC_CHANNELS)[keyof typeof IPC_CHANNELS]
