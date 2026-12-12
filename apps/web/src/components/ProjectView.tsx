import { useCallback, useEffect, useState } from 'react'
import { api, errorText, type ProjectDetail, type Status, type Task } from '../api'
import { Board } from './Board'
import { Iris } from './Iris'
import { Notes } from './Notes'
import { TaskDialog, type TaskDraft } from './TaskDialog'

type Editing = { task: Task | null; status: Status } | null

export function ProjectView({ id, onChanged, onDeleted }: {
  id: string
  onChanged: () => void
  onDeleted: () => void
}) {
  const [project, setProject] = useState<ProjectDetail | null>(null)
  const [error, setError] = useState('')
  const [tab, setTab] = useState<'tasks' | 'notes'>('tasks')
  const [editing, setEditing] = useState<Editing>(null)

  const load = useCallback(
    () =>
      api.get<ProjectDetail>(`/projects/${id}`)
        .then(({ data }) => setProject(data))
        .catch((err) => setError(errorText(err))),
    [id],
  )
  useEffect(() => { void load() }, [load])

  if (!project) {
    return error
      ? <p className="error" role="alert">{error} <a href="#/" className="underline">Back to new project</a></p>
      : <p className="text-muted" role="status">Loading project</p>
  }

  const tasks = project.tasks
  const done = tasks.filter((t) => t.status === 'DONE').length
  const setTasks = (next: Task[]) => setProject((p) => p && { ...p, tasks: next })

  /** Saves a change; if the server refuses, reload so the screen matches what is stored. */
  async function save(request: Promise<unknown>) {
    setError('')
    try {
      await request
      onChanged()
    } catch (err) {
      setError(errorText(err))
      await load()
    }
  }

  function drop(next: Task[]) {
    const counts: Record<string, number> = {}
    const ordered = next.map((t) => ({ ...t, order: (counts[t.status] = (counts[t.status] ?? -1) + 1) }))
    setTasks(ordered)
    void save(api.put(`/projects/${id}/board`, {
      tasks: ordered.map(({ id, status, order }) => ({ id, status, order })),
    }))
  }

  function saveTask(draft: TaskDraft) {
    const current = editing?.task
    setEditing(null)
    if (current) {
      setTasks(tasks.map((t) => (t.id === current.id ? { ...t, ...draft } : t)))
      void save(api.patch(`/tasks/${current.id}`, draft))
    } else {
      void save(api.post<Task>(`/projects/${id}/tasks`, draft).then(({ data }) =>
        setProject((p) => p && { ...p, tasks: [...p.tasks, data] }),
      ))
    }
  }

  function deleteTask(task: Task) {
    setEditing(null)
    setTasks(tasks.filter((t) => t.id !== task.id))
    void save(api.delete(`/tasks/${task.id}`))
  }

  async function deleteProject() {
    if (!window.confirm(`Delete "${project!.title}" with all its tasks and notes? This cannot be undone.`)) return
    try {
      await api.delete(`/projects/${id}`)
      onDeleted()
    } catch (err) {
      setError(errorText(err))
    }
  }

  const tabClass = (active: boolean) =>
    `-mb-px border-b-2 px-1 pb-2 font-semibold ${active ? 'border-cobalt text-ink' : 'border-transparent text-muted hover:text-ink'}`

  return (
    <article>
      <header className="flex flex-wrap items-start gap-x-6 gap-y-4">
        <Iris
          size={96}
          open={tasks.length ? done / tasks.length : 0}
          label={`${done} of ${tasks.length} tasks done`}
        />
        <div className="min-w-0 flex-1 basis-72">
          <h1 className="text-2xl font-bold break-words md:text-3xl">{project.title}</h1>
          {project.description && <p className="mt-2 max-w-[70ch] text-muted">{project.description}</p>}
          <p className="mt-2 text-sm font-semibold">
            {tasks.length ? `${done} of ${tasks.length} tasks done` : 'No tasks yet'}
          </p>
        </div>
        <button className="btn btn-quiet" onClick={deleteProject}>Delete project</button>
      </header>

      <nav className="mt-8 mb-4 flex gap-6 border-b border-line">
        <button className={tabClass(tab === 'tasks')} aria-current={tab === 'tasks'} onClick={() => setTab('tasks')}>
          Tasks
        </button>
        <button className={tabClass(tab === 'notes')} aria-current={tab === 'notes'} onClick={() => setTab('notes')}>
          Notes ({project.notes.length})
        </button>
      </nav>

      {error && <p className="error mb-4" role="alert">{error}</p>}

      {tab === 'tasks' ? (
        <Board
          tasks={tasks}
          onMove={setTasks}
          onDrop={drop}
          onOpen={(task) => setEditing({ task, status: task.status })}
          onAdd={(status) => setEditing({ task: null, status })}
        />
      ) : (
        <Notes
          projectId={id}
          notes={project.notes}
          onAdded={(note) => setProject((p) => p && { ...p, notes: [note, ...p.notes] })}
        />
      )}

      {editing && (
        <TaskDialog
          task={editing.task}
          status={editing.status}
          onSave={saveTask}
          onDelete={editing.task ? () => deleteTask(editing.task!) : undefined}
          onClose={() => setEditing(null)}
        />
      )}
    </article>
  )
}
