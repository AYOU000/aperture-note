import { useState, type FormEvent } from 'react'
import { api, errorText, setToken, type User } from '../api'
import { Iris } from './Iris'

export function AuthScreen({ onSignedIn }: { onSignedIn: (user: User) => void }) {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const registering = mode === 'register'

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError('')
    const body = Object.fromEntries(new FormData(event.currentTarget))
    try {
      const { data } = await api.post<{ accessToken: string; user: User }>(`/auth/${mode}`, body)
      setToken(data.accessToken)
      onSignedIn(data.user)
    } catch (err) {
      setError(errorText(err))
      setBusy(false)
    }
  }

  return (
    <main className="grid min-h-dvh lg:grid-cols-[1fr_30rem]">
      <section className="flex items-center gap-8 px-6 pt-10 lg:flex-col lg:items-start lg:justify-center lg:px-16 lg:pt-0">
        <div className="hidden lg:block"><Iris open={0.55} size={220} /></div>
        <div className="lg:mt-4">
          <h1 className="text-4xl font-bold lg:text-6xl">ApertureNote</h1>
          <p className="mt-3 max-w-md text-lg text-muted">
            Describe a goal. Get a roadmap that remembers what you have built before.
          </p>
        </div>
      </section>

      <section className="flex flex-col justify-center bg-surface px-6 py-10 sm:px-12">
        <h2 className="text-2xl font-semibold">{registering ? 'Create your account' : 'Sign in'}</h2>
        <form onSubmit={submit} className="mt-6 space-y-4">
          {registering && (
            <label className="block">
              <span className="label">Name</span>
              <input className="field" name="name" required minLength={2} autoComplete="name" />
            </label>
          )}
          <label className="block">
            <span className="label">Email</span>
            <input className="field" name="email" type="email" required autoComplete="email" />
          </label>
          <label className="block">
            <span className="label">Password</span>
            <input
              className="field"
              name="password"
              type="password"
              required
              minLength={registering ? 8 : undefined}
              autoComplete={registering ? 'new-password' : 'current-password'}
            />
            {registering && (
              <span className="mt-1 block text-sm text-muted">At least 8 characters with one capital letter.</span>
            )}
          </label>
          {error && <p className="error" role="alert">{error}</p>}
          <button className="btn btn-primary w-full" disabled={busy}>
            {registering ? 'Create account' : 'Sign in'}
          </button>
        </form>
        <p className="mt-4 text-sm text-muted">
          {registering ? 'Already have an account?' : 'New here?'}{' '}
          <button
            type="button"
            className="font-semibold text-cobalt underline"
            onClick={() => { setMode(registering ? 'login' : 'register'); setError('') }}
          >
            {registering ? 'Sign in' : 'Create an account'}
          </button>
        </p>
      </section>
    </main>
  )
}
