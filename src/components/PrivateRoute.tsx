// Composant de protection de route.
// Redirige vers /login si non authentifié, ou vers /unauthorized si le rôle ne correspond pas.

import { Navigate } from 'react-router-dom'
import { useAppSelector } from '../app/hooks'
import type { RootState } from '../app/store'
import type { JSX } from 'react'

interface PrivateRouteProps {
    role?: 'STUDENT' | 'PROFESSOR'
    children: JSX.Element
}

const PrivateRoute = ({ role, children }: PrivateRouteProps) => {
    const { token, user } = useAppSelector((state: RootState) => state.auth)

    if (!token) {
        return <Navigate to="/login" />
    }

    if (role && user?.role !== role) {
        return <Navigate to="/unauthorized" />
    }

    return children
}

export default PrivateRoute