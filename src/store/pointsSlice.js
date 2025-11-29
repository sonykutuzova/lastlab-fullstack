import { createSlice } from '@reduxjs/toolkit'

const pointsSlice = createSlice({
  name: 'points',
  initialState: {
    points: [],
    currentPoint: {
      x: 0,
      y: 0,
      r: 2,
    },
    loading: false,
  },
  reducers: {
    setCurrentPoint: (state, action) => {
      state.currentPoint = { ...state.currentPoint, ...action.payload }
    },
    addPoint: (state, action) => {
      state.points.unshift(action.payload)
    },
    setPoints: (state, action) => {
      state.points = action.payload
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
  },
})

export const { setCurrentPoint, addPoint, setPoints, setLoading } = pointsSlice.actions
export default pointsSlice.reducer