import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

const AUTH_STORAGE_KEY = 'isAuthenticated'
const LOGIN_DELAY_MS = 500
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type AuthContextValue = {
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

function readAuthState(): boolean {
  try {
    return window.localStorage.getItem(AUTH_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

function persistAuthState(isAuthenticated: boolean): void {
  try {
    if (isAuthenticated) {
      window.localStorage.setItem(AUTH_STORAGE_KEY, 'true')
    } else {
      window.localStorage.removeItem(AUTH_STORAGE_KEY)
    }
  } catch {
    // Authentication remains available for the current session if storage is disabled.
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(readAuthState)

  const login = useCallback(async (email: string, password: string) => {
    const normalizedEmail = email.trim()

    if (!normalizedEmail || !password.trim()) {
      throw new Error('Email and password are required.')
    }

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      throw new Error('Enter a valid email address.')
    }

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters long.')
    }

    await new Promise<void>((resolve) => {
      window.setTimeout(resolve, LOGIN_DELAY_MS)
    })

    persistAuthState(true)
    setIsAuthenticated(true)
  }, [])

  const logout = useCallback(() => {
    persistAuthState(false)
    setIsAuthenticated(false)
  }, [])

  const value = useMemo(
    () => ({ isAuthenticated, login, logout }),
    [isAuthenticated, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.')
  }

  return context
}
