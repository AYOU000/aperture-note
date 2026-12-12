import { useState, type FormEvent } from 'react'
import { api, errorText, type Project } from '../api'
import { Iris } from './Iris'

const EXAMPLES = [
  'Build a habit tracker with reminders',
  'Prepare a portfolio for internship applications',
  'Learn enough Docker to deploy my own API',
]

export function Home({ onCreated }: { onCreated: (id: string) => void }) {
  const [goal, setGoal] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function create(path: string, body: object) {
    setBusy(true)
    setError('')
    try {
      const { data } = await api.post<Project>(path, body)
      onCreated(data.id)
    } catch (err) {
      setError(errorText(err))
      setBusy(false)
    }
  }

  function generate(event: FormEvent) {
    event.preventDefault()
    void create('/generate', { userPrompt: goal })
  }

  return (
    <div className="mx-auto max-w-2xl py-8 md:py-20">
      <h1 className="text-4xl font-bold md:text-5xl">What do you want to build?</h1>
      <form onSubmit={generate} className="mt-8">
        <label htmlFor="goal" className="sr-only">Your goal</label>
        <textarea
          id="goal"
          className="field min-h-32 text-lg"
          placeholder="Describe the goal, who it is for, and any limits such as time or tools."
          maxLength={2000}
          required
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) e.currentTarget.form?.requestSubmit()
          }}
          disabled={busy}
        />
        {error && <p className="error mt-3" role="alert">{error}</p>}
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button className="btn btn-primary" disabled={busy || !goal.trim()}>Create roadmap</button>
          <button
            type="button"
            className="btn btn-quiet"
            disabled={busy || !goal.trim()}
            onClick={() => void create('/projects', { title: goal.trim().slice(0, 200) })}
          >
            Start with an empty board
          </button>
        </div>
      </form>

      {busy ? (
        <div className="mt-10 flex items-center gap-4" role="status">
          <Iris open={0.4} size={56} spinning />
          <p className="text-muted">Working on your project. This can take a few seconds.</p>
        </div>
      ) : (
        <div className="mt-10">
          <p className="text-sm text-muted">Or start from one of these:</p>
          <ul className="mt-2 space-y-1">
            {EXAMPLES.map((example) => (
              <li key={example}>
                <button
                  type="button"
                  className="text-left text-cobalt underline decoration-cobalt/30 hover:decoration-cobalt"
                  onClick={() => setGoal(example)}
                >
                  {example}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
