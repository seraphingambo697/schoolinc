// Layout minimal pour les pages d'authentification (login/register).
// Il centre un conteneur qui affichera le composant enfant via <Outlet />.
import { Outlet } from 'react-router-dom'

const AuthLayout = () => {
    return (
        <div className="auth-layout">
            <div className="auth-card">
                <Outlet />
            </div>
        </div>
    )
}

export default AuthLayout