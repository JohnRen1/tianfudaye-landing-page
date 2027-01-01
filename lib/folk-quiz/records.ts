import type { RecordRow } from './types'

const STORAGE_KEY = 'folk-quiz-records'

const mockRows: RecordRow[] = []

export const NAME_TAKEN_MESSAGE = '该姓名已参加过'

export function nameKey(name: string) {
  return name.trim().replace(/\s+/g, '').toLowerCase()
}

export function isNameTaken(name: string, rows: Pick<RecordRow, 'name'>[]) {
  const key = nameKey(name)
  return key.length > 0 && rows.some((row) => nameKey(row.name) === key)
}

export function loadStoredRows(): RecordRow[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? (parsed as RecordRow[]) : []
  } catch {
    return []
  }
}

export function sampleRows() {
  return mockRows
}

export function leaderboardFrom(stored: RecordRow[]): RecordRow[] {
  const taken = new Set(stored.map((row) => nameKey(row.name)))
  const samples = mockRows.filter((row) => !taken.has(nameKey(row.name)))
  return [...samples, ...stored].sort((a, b) => a.finalDuration - b.finalDuration || a.submittedAt.localeCompare(b.submittedAt))
}

export function leaderboardRows(): RecordRow[] {
  return leaderboardFrom(loadStoredRows())
}

type StoredRecordResponse = { success: true; data: RecordRow[] } | { success: false; error?: { message?: string } }

export type QuizEventState = { startAt: string | null; endAt: string | null; serverNow: string }

export async function fetchEvent(): Promise<QuizEventState> {
  const response = await fetch('/api/folk-quiz/event', { cache: 'no-store' })
  const body = (await response.json()) as { success: true; data: QuizEventState } | { success: false; error?: { message?: string } }
  if (!response.ok || !body.success) {
    throw new Error(body.success ? '活动时间读取失败' : body.error?.message || '活动时间读取失败')
  }
  return body.data
}

export async function saveEvent(startAt: string, endAt: string): Promise<QuizEventState> {
  const response = await fetch('/api/folk-quiz/event', {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ startAt, endAt }),
  })
  const body = (await response.json()) as { success: true; data: QuizEventState } | { success: false; error?: { message?: string } }
  if (!response.ok || !body.success) {
    throw new Error(!body.success && body.error?.message ? body.error.message : '活动时间没有保存')
  }
  return body.data
}

export function eventLimitSeconds(event: QuizEventState | null) {
  if (!event?.startAt || !event.endAt) return 30 * 60
  return Math.max(0, Math.floor((Date.parse(event.endAt) - Date.parse(event.startAt)) / 1000))
}

export function formatEventTime(iso: string) {
  return new Date(iso).toLocaleString('zh-CN', { hour12: false, timeZone: 'Asia/Shanghai', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}

export function toDatetimeLocalValue(iso: string) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(iso))
  const read = (type: string) => parts.find((part) => part.type === type)?.value ?? ''
  return `${read('year')}-${read('month')}-${read('day')}T${read('hour')}:${read('minute')}`
}

export function fromDatetimeLocalValue(value: string) {
  return new Date(`${value}:00+08:00`).toISOString()
}

export async function fetchRecords(): Promise<RecordRow[]> {
  const response = await fetch('/api/folk-quiz/records', { cache: 'no-store' })
  const body = (await response.json()) as StoredRecordResponse
  if (!response.ok || !body.success) {
    throw new Error(body.success ? '成绩读取失败' : body.error?.message || '成绩读取失败')
  }
  return body.data
}

export async function submitRecord(row: Omit<RecordRow, 'id' | 'phone' | 'submittedAt'> & { phone: string }): Promise<RecordRow> {
  const response = await fetch('/api/folk-quiz/records', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(row),
  })
  const body = (await response.json()) as { success: true; data: RecordRow } | { success: false; error?: { message?: string } }
  if (!response.ok || !body.success) {
    throw new Error(!body.success && body.error?.message ? body.error.message : '成绩没有保存')
  }
  return body.data
}

export async function clearRecords(): Promise<{ deletedCount: number }> {
  const response = await fetch('/api/folk-quiz/records', { method: 'DELETE' })
  const body = (await response.json()) as { success: true; data: { deletedCount: number } } | { success: false; error?: { message?: string } }
  if (!response.ok || !body.success) {
    throw new Error(!body.success && body.error?.message ? body.error.message : '台账清理失败')
  }
  return body.data
}

export function formatSpokenDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remain = seconds % 60
  if (minutes < 60) return `${minutes}分${remain}秒`
  const hours = Math.floor(minutes / 60)
  return `${hours}小时${minutes % 60}分${remain}秒`
}

export function saveRows(rows: RecordRow[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rows))
}

export function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0')
  const remain = (seconds % 60).toString().padStart(2, '0')
  return `${minutes}:${remain}`
}

export function maskPhone(phone: string) {
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}

export function validPhone(phone: string) {
  return /^1[3-9]\d{9}$/.test(phone)
}
