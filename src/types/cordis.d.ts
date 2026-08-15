declare module 'cordis' {
  export interface Context {
    webServer?: any
    sessions?: any
    [key: string]: any
  }
  export interface Session {
    content?: string
    illustrationRequested?: boolean
    illustrationConfig?: any
    [key: string]: any
  }
  export interface Request {
    body: any
  }
  export interface Response {
    json(data: any): void
    status(code: number): Response
  }
}
