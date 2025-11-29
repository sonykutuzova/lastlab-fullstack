import React from 'react'
import './ResultsTable.css'

const ResultsTable = ({ points }) => {
  const pointsList = points || []

  return (
    <div className="results-card">
      <div className="results-table-container">
        <table className="results-table">
          <thead>
            <tr>
              <th>X</th>
              <th>Y</th>
              <th>R</th>
              <th>Результат</th>
              <th>Время</th>
              <th>Время работы (нс)</th>
            </tr>
          </thead>
          <tbody>
            {pointsList.map((point, index) => (
              <tr key={index} className={index % 2 === 0 ? 'results-row-odd' : 'results-row-even'}>
                <td>{point.x}</td>
                <td>{point.y}</td>
                <td>{point.r}</td>
                <td>{point.hit ? 'Попал' : 'Промазал'}</td>
                <td>{point.submitTime}</td>
                <td>{point.processTimeMs}</td>
              </tr>
            ))}
            {pointsList.length === 0 && (
              <tr>
                <td colSpan="6" className="no-data">
                  Нет данных
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ResultsTable