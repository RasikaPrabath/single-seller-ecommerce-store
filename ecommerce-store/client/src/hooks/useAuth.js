import { useDispatch, useSelector } from 'react-redux'
import { setUser, logout as logoutAction } from '../store/slices/authSlice'

export const useAuth = () => {
  const dispatch = useDispatch()
  const auth = useSelector((state) => state.auth)

  const setUserData = (userData) => {
    dispatch(setUser(userData))
  }

  const logout = () => {
    dispatch(logoutAction())
  }

  const isAdmin = () => {
    return auth.user?.role === 'admin'
  }

  const isAuthenticated = () => {
    return auth.isAuthenticated && auth.token
  }

  return {
    user: auth.user,
    isAuthenticated: isAuthenticated(),
    isAdmin: isAdmin(),
    isLoading: auth.isLoading,
    error: auth.error,
    token: auth.token,
    setUserData,
    logout,
  }
}
