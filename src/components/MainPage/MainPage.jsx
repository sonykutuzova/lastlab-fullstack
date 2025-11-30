import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../store/authSlice'
import { setCurrentPoint, addPoint, setPoints } from '../../store/pointsSlice'
import { fetchPoints, submitPoint } from '../../services/api'
import Graph from '../Graph/Graph'
import ResultsTable from '../ResultsTable/ResultsTable'
import './MainPage.css'

const ErrorModal = ({ message, visible, onClose }) => {
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => onClose(), 4000);
    return () => clearTimeout(t);
  }, [visible, onClose]);

  if (!visible) return null;

  return (
    <div className="error-modal-backdrop" onClick={onClose}>
      <div className="error-modal" onClick={(e) => e.stopPropagation()}>
        <div className="error-modal-header">
          <strong>Ошибка</strong>
          <button className="error-modal-close" onClick={onClose}>×</button>
        </div>
        <div className="error-modal-body">
          <p>{message}</p>
        </div>
        <div className="error-modal-footer">
          <button className="btn" onClick={onClose}>Закрыть</button>
        </div>
      </div>
    </div>
  );
};



const MainPage = () => {
  const dispatch = useDispatch()
  const { currentPoint, points, loading } = useSelector(state => state.points)
  const { token } = useSelector(state => state.auth)
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  useEffect(() => {
    loadPoints()
  }, [token])


  const handleInvalidClick = (message) => {
    setModalMessage(message);
    setModalVisible(true);
  }

  const loadPoints = async () => {
    try {
      const result = await fetchPoints()
      dispatch(setPoints(result || []))
    } catch (err) {
      if (err.status === 401) {
        handleLogout()
        return
      }
      setModalMessage('Токен невалиден')
      setModalVisible(true)
    }
  }


  const handleXChange = (value) => {
    const x = parseFloat(value)
    if (x >= -5 && x <= 3) {
      dispatch(setCurrentPoint({ x }))
    }
  }
  const handleYChange = (value) => {
    const y = parseFloat(value)
    if (y >= -5 && y <= 3) {
      dispatch(setCurrentPoint({ y }))
    }
  }
  const handleRChange = (value) => {
    dispatch(setCurrentPoint({ r: parseFloat(value) }))
  }


  const handleCheckPoint = async () => {
    const { x, y, r } = currentPoint
    try {
      await submitPoint(Number(x), Number(y), Number(r))
      await loadPoints()
    } catch (err) {
      if (err.status === 401) {
        handleLogout()
        return
      }
      setModalMessage('Токен невалиден')
      setModalVisible(true)
    }
  }
  const handleGraphClick = async (rawX, rawY) => {
    const nx = Number(rawX.toFixed(2))
    const ny = Number(rawY.toFixed(2))
    const nr = Number(currentPoint.r)
    dispatch(setCurrentPoint({ x: nx, y: ny }))

    try {
      await submitPoint(nx, ny, nr)
      await loadPoints()
    } catch (err) {
      if (err.status === 401) {
        handleLogout()
        return
      }
      setModalMessage(err.message || 'Ошибка при отправке точки')
      setModalVisible(true)
    }
  }
  const handleLogout = () => {
    dispatch(logout())
  }
  const rValues = [1, 1.5, 2, 2.5, 3]

  return (
    <div className="main-page">
      <div className="main-container">
        <div className="header-main">
          <button onClick={handleLogout} className="back-link">←</button>
          Кутузова Софья, P3210, Вариант 466441
        </div>

        <div className="content-row">
          <div className="form-section">
            <div className="form-card">
              <div className="form-title">Введите параметры:</div>

              <div className="input-group">
                <label>X координата:</label>
                <div className="spinner-container">
                  <button
                    onClick={() => handleXChange(Number((currentPoint.x - 0.1).toFixed(1)))}
                    disabled={currentPoint.x <= -5}
                    className="spinner-btn"
                  >-</button>
                  <span className="spinner-value">{currentPoint.x.toFixed(1)}</span>
                  <button
                    onClick={() => handleXChange(Number((currentPoint.x + 0.1).toFixed(1)))}
                    disabled={currentPoint.x >= 3}
                    className="spinner-btn"
                  >+</button>
                </div>
              </div>

              <div className="input-group">
                <label>Y координата:</label>
                <div className="spinner-container">
                  <button
                    onClick={() => handleYChange(Number((currentPoint.y - 0.1).toFixed(1)))}
                    disabled={currentPoint.y <= -5}
                    className="spinner-btn"
                  >-</button>
                  <span className="spinner-value">{currentPoint.y.toFixed(1)}</span>
                  <button
                    onClick={() => handleYChange(Number((currentPoint.y + 0.1).toFixed(1)))}
                    disabled={currentPoint.y >= 5}
                    className="spinner-btn"
                  >+</button>
                </div>
              </div>

              <div className="input-group">
                <label>Радиус R:</label>
                <div className="r-links">
                  {rValues.map(r => (
                    <button
                      key={r}
                      className={`r-link ${currentPoint.r === r ? 'active' : ''}`}
                      onClick={() => handleRChange(r)}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleCheckPoint}
                disabled={loading}
                className="submit-button"
              >
                {loading ? 'Проверка' : 'Проверить попадание'}
              </button>
            </div>
          </div>

          <div className="image-section">
            <div className="graph-title">Область попадания:</div>
            <Graph
              r={currentPoint.r}
              points={points}
              onPointClick={handleGraphClick}
              onInvalidClick={handleInvalidClick}
            />
          </div>
        </div>

        <div className="results-section">
          <ResultsTable points={points} />
          <ErrorModal
            message={modalMessage}
            visible={modalVisible}
            onClose={() => setModalVisible(false)}
          />

        </div>
      </div>
    </div>
  )
}

export default MainPage