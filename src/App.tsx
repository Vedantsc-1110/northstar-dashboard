import { useAuth } from './auth/AuthContext'
import HomePage from './components/HomePage'
import LoginPage from './components/LoginPage'

function App() {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? <HomePage /> : <LoginPage />
}

export default App
