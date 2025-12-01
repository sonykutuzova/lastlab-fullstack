import React, { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { loginSuccess } from '../../store/authSlice'
import { login, register } from '../../services/api'
import './StartPage.css'

const StartPage = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isLogin, setIsLogin] = useState(true)
  const [error, setError] = useState('')
  const dispatch = useDispatch()

  const [time, setTime] = useState('')
  const [date, setDate] = useState('')
  const [activeDay, setActiveDay] = useState('')

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']


  //часы
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString())
      setDate(now.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      }))

      setActiveDay(days[now.getDay()])
    }

    updateDateTime()
    const interval = setInterval(updateDateTime, 1000)
    return () => clearInterval(interval)
  }, [])


  //регистрируемся или логинимся
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const apiMethod = isLogin ? login : register
      const result = await apiMethod(username, password)

      //token в Redux, token в localStorage в методе loginSuccess
      dispatch(loginSuccess({
        token: result.token
      }))

    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="start-container">
      <div className="main-container">
        <div className="header">
          Кутузова Софья, P3210, 466441
        </div>
      </div>

      <div id="clock">
        <div id="time" className="glow">{time}</div>
        <div id="date">{date}</div>
      </div>

      <div className="container">
        <ul id="days">
          {days.map(day => (
            <li key={day} className={`${day} ${activeDay === day ? 'glow' : ''}`}>
              {day.slice(0, 1).toUpperCase() + day.slice(1, 3)}
            </li>
          ))}
        </ul>
      </div>

      <div className="auth-card">
        <h2>{isLogin ? 'Вход' : 'Регистрация'}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Логин"
            required
            className="auth-input"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Пароль"
            required
            className="auth-input"
          />
          {error && <div className="error-message">{error}</div>}
          <button type="submit" className="submit-button auth-submit">
            {isLogin ? 'Войти' : 'Зарегистрироваться'}
          </button>
        </form>
        <button
          onClick={() => setIsLogin(!isLogin)}
          className="switch-auth-button"
        >
          {isLogin ? 'Зарегистрироваться' : 'Войти'}
        </button>
      </div>
    </div>
  )
}

export default StartPage