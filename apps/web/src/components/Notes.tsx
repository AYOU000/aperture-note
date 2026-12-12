import { useState, type FormEvent } from 'react'
import { api, errorText, type Note } from '../api'

export function Notes({ projectId, notes, onAdded }: {
  projectId: string
  notes: Note[]
  onAdded: (note: Note) => void
}) {
  const [content, setContent] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function submit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      const { data } = await api.post<Note[]>(`/projects/${projectId}/notes`, { content })
      onAdded(data[0])
      setContent('')
    } catch (err) {
      setError(errorText(err))
    }
    setBusy(false)
  }

  return (
    <div className="max-w-2xl">
      <form onSubmit={submit}>
        <label htmlFor="note" className="label">Add a note</label>
        <textarea
          id="note"
          className="field min-h-24"
          placeholder="A decision, a constraint, something you learned. Future roadmaps can draw on it."
          maxLength={5000}
          required
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        {error && <p className="error mt-2" role="alert">{error}</p>}
        <button className="btn btn-primary mt-2" disabled={busy || !content.trim()}>
          {busy ? 'Saving note' : 'Save note'}
        </button>
      </form>
      {notes.length === 0 ? (
        <p className="mt-8 text-muted">No notes on this project yet.</p>
      ) : (
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {notes.map((note) => (
            <li key={note.id} className="py-4">
              <p className="break-words whitespace-pre-wrap">{note.content}</p>
              <time className="mt-1 block text-sm text-muted" dateTime={note.createdAt}>
                {new Date(note.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}
              </time>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
