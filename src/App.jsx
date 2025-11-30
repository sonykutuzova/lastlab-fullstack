// главный компонент, который рендерится
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import StartPage from './components/StartPage/StartPage'
import MainPage from './components/MainPage/MainPage'
import { setAuthFromStorage } from './store/authSlice'


function App() {
  const dispatch = useDispatch()
  const { isAuthenticated } = useSelector(state => state.auth)

  useEffect(() => {
    // Берём token из localStorage. Если он есть — считаем, что пользователь "вошёл".
    // валидацию делает сервер при запросах.
    const token = localStorage.getItem('jwt')
    if (!token) {
      dispatch(setAuthFromStorage({ token: null }))
      return
    }
    dispatch(setAuthFromStorage({ token }))
  }, [dispatch])

  return (
    <div className="App">
      {isAuthenticated ? <MainPage /> : <StartPage />}
    </div>
  )
}

export default App