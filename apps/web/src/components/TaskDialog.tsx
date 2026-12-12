import { useEffect, useRef, type FormEvent } from 'react'
import type { Priority, Status, Task } from '../api'
import { COLUMNS } from './columns'

export type TaskDraft = { title: string; description: string; status: Status; priority: Priority }

export function TaskDialog({ task, status, onSave, onDelete, onClose }: {
  task: Task | null
  status: Status
  onSave: (draft: TaskDraft) => void
  onDelete?: () => void
  onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal()
  }, [])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const draft = Object.fromEntries(new FormData(event.currentTarget)) as TaskDraft
    if (draft.title.trim()) onSave(draft)
  }

  return (
    <dialog ref={ref} className="sheet" onClose={onClose} aria-labelledby="task-dialog-title">
      <h2 id="task-dialog-title" className="text-xl font-semibold">{task ? 'Edit task' : 'New task'}</h2>
      <form onSubmit={submit} className="mt-4 space-y-4">
        <label className="block">
          <span className="label">Title</span>
          <input className="field" name="title" required maxLength={200} defaultValue={task?.title} autoFocus />
        </label>
        <label className="block">
          <span className="label">Details</span>
          <textarea className="field min-h-28" name="description" maxLength={2000} defaultValue={task?.description ?? ''} />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label>
            <span className="label">Column</span>
            <select className="field" name="status" defaultValue={task?.status ?? status}>
              {COLUMNS.map((c) => <option key={c.status} value={c.status}>{c.title}</option>)}
            </select>
          </label>
          <label>
            <span className="label">Priority</span>
            <select className="field" name="priority" defaultValue={task?.priority ?? 'MEDIUM'}>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>
          </label>
        </div>
        <div className="flex gap-2 pt-2">
          {onDelete && (
            <button type="button" className="btn mr-auto text-high hover:bg-high/5" onClick={onDelete}>
              Delete task
            </button>
          )}
          <button type="button" className="btn btn-quiet ml-auto" onClick={() => ref.current?.close()}>Cancel</button>
          <button className="btn btn-primary">{task ? 'Save task' : 'Add task'}</button>
        </div>
      </form>
    </dialog>
  )
}
