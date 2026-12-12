import { useEffect, useState } from 'react'
import { api, refreshSession, setSignedOutHandler, setToken, type User } from './api'
import { AuthScreen } from './components/AuthScreen'
import { Workspace } from './components/Workspace'

function App() {
  // undefined = still checking the refresh cookie
  const [user, setUser] = useState<User | null | undefined>(undefined)

  useEffect(() => {
    setSignedOutHandler(() => { setToken(null); setUser(null) })
    refreshSession()
      .then(() => api.get<User>('/auth/me'))
      .then(({ data }) => setUser(data))
      .catch(() => setUser(null))
  }, [])

  async function signOut() {
    await api.post('/auth/logout').catch(() => {})
    setToken(null)
    window.location.hash = '/'
    setUser(null)
  }

  if (user === undefined) return null
  return user ? <Workspace user={user} onSignOut={signOut} /> : <AuthScreen onSignedIn={setUser} />
}

export default App
