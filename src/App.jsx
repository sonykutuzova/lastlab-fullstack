// App.jsx
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import StartPage from './components/StartPage/StartPage'
import MainPage from './components/MainPage/MainPage'
import { setAuthFromStorage, logout } from './store/authSlice'

function parseJwt(token) {
  try {
    const payload = token.split('.')[1]
    const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
    return JSON.parse(decodeURIComponent(escape(decoded)))
  } catch (e) {
    return null
  }
}

function App() {
  const dispatch = useDispatch()
  const { isAuthenticated, token } = useSelector(state => state.auth)

  useEffect(() => {
    const token = localStorage.getItem('jwt')
    if (!token) {
      dispatch(setAuthFromStorage({ token: null }))
      return
    }

    const payload = parseJwt(token)
    if (!payload || !payload.exp) {
      // некорректный токен — удаляем
      localStorage.removeItem('jwt')
      dispatch(setAuthFromStorage({ token: null }))
      return
    }

    const expiryMs = payload.exp * 1000
    const now = Date.now()

    if (expiryMs <= now) {
      localStorage.removeItem('jwt')
      dispatch(setAuthFromStorage({ token: null }))
      return
    }

    dispatch(setAuthFromStorage({ token, user: { username: payload.sub } })) // если у вас username в sub

    const timeout = expiryMs - now
    const timer = setTimeout(() => {
      dispatch(logout())
    }, timeout)

    return () => clearTimeout(timer)
  }, [dispatch])

  return (
    <div className="App">
      {isAuthenticated ? <MainPage /> : <StartPage />}
    </div>
  )
}

export default App
