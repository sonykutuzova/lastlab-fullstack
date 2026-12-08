import React, { useRef, useEffect } from 'react'
import './Graph.css'

const Graph = ({ r, points, onPointClick, onInvalidClick }) => {
  const canvasRef = useRef(null)

  useEffect(() => {
    drawGraph()
  }, [r, points])

  const drawGraph = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height
    const padding = 40
    const scale = 30

    ctx.clearRect(0, 0, width, height)
    drawTargetArea(ctx, width, height, padding, scale, r)
    drawAxes(ctx, width, height, padding)
    drawPoints(ctx, width, height, padding, scale, r)
  }

  const drawTargetArea = (ctx, width, height, padding, scale, r) => {
    const centerX = width / 2
    const centerY = height / 2

    ctx.fillStyle = '#f9a8d4'
    ctx.strokeStyle = '#db2777'
    ctx.lineWidth = 2

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX + r/2 * scale, centerY);
    ctx.lineTo(centerX + r/2 * scale, centerY - r * scale);
    ctx.lineTo(centerX, centerY - r * scale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath()
    ctx.moveTo(centerX, centerY)
    ctx.lineTo(centerX - (r / 2) * scale, centerY)
    ctx.lineTo(centerX, centerY - r * scale)
    ctx.closePath()
    ctx.fill()
    ctx.stroke()

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, (r / 2) * scale, 0, Math.PI / 2, false);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  const drawAxes = (ctx, width, height, padding) => {
    ctx.strokeStyle = '#9d174d'
    ctx.lineWidth = 2
    const centerX = width / 2
    const centerY = height / 2
    const tickSize = 5
    const step = 30

    ctx.beginPath()
    ctx.moveTo(padding, height / 2)
    ctx.lineTo(width - padding, height / 2)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(width / 2, height - padding)
    ctx.lineTo(width / 2, padding)
    ctx.stroke()

  for (let i = -5; i <= 5; i++) {
    const x = centerX + i * step
    ctx.beginPath()
    ctx.moveTo(x, centerY - tickSize)
    ctx.lineTo(x, centerY + tickSize)
    ctx.stroke()
    if (i !== 0) ctx.fillText(i, x - 3, centerY + 15)
  }

  for (let i = -5; i <= 5; i++) {
    const y = centerY - i * step
    ctx.beginPath()
    ctx.moveTo(centerX - tickSize, y)
    ctx.lineTo(centerX + tickSize, y)
    ctx.stroke()
    if (i !== 0) ctx.fillText(i, centerX + 5, y + 3)
  }

    ctx.fillStyle = '#9d174d'
    ctx.font = '14px Arial'
    ctx.fillText('X', width - padding + 5, height / 2 - 5)
    ctx.fillText('Y', width / 2 + 5, padding - 5)
    ctx.fillText('0', width / 2 - 10, height / 2 + 15)
  }

  const drawPoints = (ctx, width, height, padding, scale, currentR) => {
    const pointsToDraw = Array.isArray(points) ? points : []

    pointsToDraw.forEach(point => {
      if (!point || point.r === undefined) return

      const scaleFactor = currentR / point.r
      const scaledX = point.x * scaleFactor
      const scaledY = point.y * scaleFactor

      const canvasX = width / 2 + scaledX * scale
      const canvasY = height / 2 - scaledY * scale

      ctx.beginPath()
      ctx.arc(canvasX, canvasY, 6, 0, 2 * Math.PI)
      ctx.fillStyle = point.hit ? '#00cc00' : '#ff0000'
      ctx.fill()
      ctx.strokeStyle = '#9d174d'
      ctx.lineWidth = 2
      ctx.stroke()
    })
  }

  const handleCanvasClick = (event) => {
    if (!onPointClick && !onInvalidClick) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;

    const planeCoords = transformCanvasToPlane(clickX, clickY, r, canvas);

    const x = Number(planeCoords.x.toFixed(2));
    const y = Number(planeCoords.y.toFixed(2));

    if (x < -5 || x > 3) {
      if (onInvalidClick) onInvalidClick(`X (${x}) вне допустимого диапазона: [-5, 3]`);
      return;
    }
    if (y < -5 || y > 3) {
      if (onInvalidClick) onInvalidClick(`Y (${y}) вне допустимого диапазона: [-5, 3]`);
      return;
    }
    if (onPointClick) onPointClick(x, y);
  }


  const transformCanvasToPlane = (canvasX, canvasY, r, canvas) => {
    const width = canvas.width;
    const height = canvas.height;
    const scale = 30;
    const rawX = (canvasX - width / 2) / scale;
    const rawY = (height / 2 - canvasY) / scale;
    return { x: rawX, y: rawY };
  }


  return (
    <div className="graph-container">
      <canvas
        ref={canvasRef}
        width={400}
        height={400}
        onClick={handleCanvasClick}
        className="graph-canvas"
      />
    </div>
  )
}

export default Graph