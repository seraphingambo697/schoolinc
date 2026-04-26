// Presenter pour le layout principal (liens de navigation, rôle, déconnexion).
import { useMemo } from 'react'
import { useAppSelector } from '../app/hooks'
import type { RootState } from '../app/store'
import { useAuthPresenter } from '../presenters/useAuthPresenter'
import type { LayoutViewModel, NavigationLink } from '../models/ViewModels/LayoutViewModel'

export const useLayoutPresenter = () => {
    const { user } = useAppSelector((state: RootState) => state.auth)
    const { handleLogout } = useAuthPresenter()

    const navigationLinks: NavigationLink[] = useMemo(() => {
        if (!user) return []
        if (user.role === 'STUDENT') {
            return [
                { label: 'Accueil', path: '/student' },
                { label: 'Mes notes', path: '/student/grades' },
            ]
        }
        if (user.role === 'PROFESSOR') {
            return [
                { label: 'Tableau de bord', path: '/professor' },
                { label: 'Cours', path: '/professor/courses' },
                { label: 'Notes', path: '/professor/grades' },
            ]
        }
        return []
    }, [user])

    const viewModel: LayoutViewModel = {
        userFullName: user?.pseudo ?? 'Utilisateur',
        userRole: user?.role ?? 'STUDENT',
        navigationLinks,
        isAuthenticated: !!user,
    }

    return { viewModel, handleLogout }
}