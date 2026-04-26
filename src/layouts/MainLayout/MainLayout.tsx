// Layout principal pour les utilisateurs authentifiés.
// Affiche le Header, la Sidebar et le contenu de la route active (<Outlet />).
import { Outlet } from 'react-router-dom'
import { useLayoutPresenter } from '../useLayoutPresenter'
import Header from './Header'
import Sidebar from './Sidebar'

const MainLayout = () => {
    const { viewModel, handleLogout } = useLayoutPresenter()

    return (
        <div className="app-layout">
            <Header
                userFullName={viewModel.userFullName}
                isAuthenticated={viewModel.isAuthenticated}
                onLogout={handleLogout}
            />
            <div className="main-content">
                <Sidebar links={viewModel.navigationLinks} />
                <main className="content">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default MainLayout