export type SqlValidationResponse = {
  success: boolean
  parameters: string[]
  errors: string[]
}

export type RuntimeRow = Record<string, unknown>

export type RuntimeQueryResponse = {
  columns: string[]
  rows: RuntimeRow[]
  rowCount: number
}
