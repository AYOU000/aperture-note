import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'
import { api, errorText, type ProjectSummary, type User } from '../api'
import { Home } from './Home'
import { Iris } from './Iris'
import { ProjectView } from './ProjectView'

// Hash routes (#/p/<id>) survive a reload without any server configuration.
const subscribe = (notify: () => void) => {
  window.addEventListener('hashchange', notify)
  return () => window.removeEventListener('hashchange', notify)
}
const projectIdFromHash = () => window.location.hash.match(/^#\/p\/([\w-]+)/)?.[1] ?? null
const open = (id: string | null) => { window.location.hash = id ? `/p/${id}` : '/' }

export function Workspace({ user, onSignOut }: { user: User; onSignOut: () => void }) {
  const activeId = useSyncExternalStore(subscribe, projectIdFromHash)
  const [projects, setProjects] = useState<ProjectSummary[] | null>(null)
  const [error, setError] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  const load = useCallback(
    () =>
      api.get<ProjectSummary[]>('/projects')
        .then(({ data }) => { setProjects(data); setError('') })
        .catch((err) => setError(errorText(err))),
    [],
  )
  useEffect(() => { void load() }, [load, activeId])

  const go = (id: string | null) => { setMenuOpen(false); open(id) }

  return (
    <div className="min-h-dvh md:grid md:grid-cols-[17rem_1fr]">
      <aside className="border-b border-line bg-surface md:sticky md:top-0 md:flex md:h-dvh md:flex-col md:border-r md:border-b-0">
        <div className="flex items-center gap-2 p-4">
          <Iris open={0.5} size={28} />
          <span className="font-display text-lg font-bold">ApertureNote</span>
          <button
            className="btn btn-outline ml-auto md:hidden"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            Projects
          </button>
        </div>
        <div className={`${menuOpen ? 'block' : 'hidden'} md:flex md:min-h-0 md:flex-1 md:flex-col`}>
          <div className="px-4">
            <button className="btn btn-primary w-full" onClick={() => go(null)}>New project</button>
          </div>
          <nav aria-label="Projects" className="mt-3 overflow-y-auto px-2 md:flex-1">
            {error && <p className="error m-2" role="alert">{error}</p>}
            {projects?.length === 0 && <p className="p-2 text-sm text-muted">Your projects will be listed here.</p>}
            <ul>
              {projects?.map((p) => {
                const done = p.tasks.filter((t) => t.status === 'DONE').length
                return (
                  <li key={p.id}>
                    <a
                      href={`#/p/${p.id}`}
                      onClick={() => setMenuOpen(false)}
                      aria-current={p.id === activeId ? 'page' : undefined}
                      className="flex items-center gap-3 rounded-md p-2 text-sm hover:bg-ink/5 aria-[current=page]:bg-cobalt/10 aria-[current=page]:font-semibold"
                    >
                      <Iris size={24} open={p.tasks.length ? done / p.tasks.length : 0} />
                      <span className="line-clamp-2 min-w-0">{p.title}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
          <div className="flex items-center gap-2 border-t border-line p-3">
            <span className="min-w-0 truncate text-sm text-muted">{user.name || user.email}</span>
            <button className="btn btn-quiet ml-auto" onClick={onSignOut}>Sign out</button>
          </div>
        </div>
      </aside>

      <main className="min-w-0 px-4 py-6 md:px-8">
        {activeId
          ? <ProjectView key={activeId} id={activeId} onChanged={load} onDeleted={() => go(null)} />
          : <Home onCreated={go} />}
      </main>
    </div>
  )
}
