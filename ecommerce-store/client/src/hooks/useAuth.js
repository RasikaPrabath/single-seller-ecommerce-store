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

  return {
    user: auth.user,
    isAuthenticated: !!auth.user,
    isAdmin: auth.user?.role === 'admin',
    isLoading: auth.isLoading,
    error: auth.error,
    accessToken: auth.accessToken,
    setUserData,
    logout,
  }
}
