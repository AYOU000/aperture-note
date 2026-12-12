import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios'

export type Status = 'TODO' | 'IN_PROGRESS' | 'DONE'
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH'

export interface User { id: string; name: string | null; email: string }
export interface Task {
  id: string
  title: string
  description: string | null
  status: Status
  priority: Priority
  order: number
}
export interface Note { id: string; content: string; createdAt: string }
export interface Project { id: string; title: string; description: string | null; createdAt: string }
export type ProjectSummary = Project & { tasks: { status: Status }[] }
export type ProjectDetail = Project & { tasks: Task[]; notes: Note[] }

export const api = axios.create({ baseURL: '/api', withCredentials: true })

// The access token lives in memory only; the httpOnly refresh cookie restores it.
let accessToken: string | null = null
let onSignedOut = () => {}
export const setToken = (token: string | null) => { accessToken = token }
export const setSignedOutHandler = (handler: () => void) => { onSignedOut = handler }

let refreshing: Promise<void> | null = null
export const refreshSession = () =>
  (refreshing ??= axios
    .post<{ accessToken: string }>('/api/auth/refresh')
    .then((res) => setToken(res.data.accessToken))
    .finally(() => { refreshing = null }))

api.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`
  return config
})

api.interceptors.response.use(undefined, async (error: AxiosError<{ code?: string }>) => {
  const config = error.config as (InternalAxiosRequestConfig & { retried?: boolean }) | undefined
  if (config && !config.retried && error.response?.data?.code === 'TOKEN_EXPIRED') {
    config.retried = true
    try {
      await refreshSession()
    } catch {
      onSignedOut()
      throw error
    }
    return api(config)
  }
  throw error
})

/** Turns any of the server's error shapes into one sentence for the screen. */
export function errorText(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data: unknown = error.response?.data
    if (typeof data === 'string' && data && !data.startsWith('<')) return data
    if (data && typeof data === 'object') {
      const { message, error: text, errors } = data as {
        message?: string
        error?: string
        errors?: Record<string, string[]>
      }
      if (errors) return Object.values(errors).flat().join('. ')
      if (message || text) return (message ?? text)!
    }
    return 'Cannot reach the server. Check that it is running, then try again.'
  }
  return 'Something went wrong. Try again.'
}
