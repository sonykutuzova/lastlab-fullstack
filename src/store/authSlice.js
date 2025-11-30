import { createSlice } from '@reduxjs/toolkit'

const tokenFromStorage = localStorage.getItem('jwt')

const initialState = {
  isAuthenticated: !!tokenFromStorage,
  token: tokenFromStorage,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.isAuthenticated = true
      state.token = action.payload.token
      localStorage.setItem('jwt', action.payload.token)
    },
    setAuthFromStorage: (state, action) => {
      state.token = action.payload.token
      state.isAuthenticated = !!action.payload.token
    },
    logout: (state) => {
      state.isAuthenticated = false
      state.token = null
      localStorage.removeItem('jwt')
    },
  },
})

export const { loginSuccess, setAuthFromStorage, logout } = authSlice.actions
export default authSlice.reducer
