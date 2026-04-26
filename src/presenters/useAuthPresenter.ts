// Presenter pour l'authentification. Il expose un ViewModel et des callbacks.
// Il utilise le slice auth via Redux (dispatch) et le state du store.
import { useCallback } from 'react'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { login, register, logout } from '../slices/authSlice'
import type { RootState } from '../app/store'
import type { AuthViewModel } from '../models/ViewModels/AuthViewModel'

export const useAuthPresenter = () => {
    const dispatch = useAppDispatch()
    const authState = useAppSelector((state: RootState) => state.auth)

    const handleLogin = useCallback(
        (email: string, password: string) => dispatch(login({ email, password })),
        [dispatch]
    )
    const handleRegister = useCallback(
        (email: string, pseudo: string, password: string, role: string) =>
            dispatch(register({ email, pseudo, password, role })),
        [dispatch]
    )
    const handleLogout = useCallback(() => dispatch(logout()), [dispatch])

    const viewModel: AuthViewModel = {
        isAuthenticated: !!authState.token,
        currentUser: authState.user,
        loading: authState.loading,
        error: authState.error,
    }

    return { viewModel, handleLogin, handleRegister, handleLogout }
}