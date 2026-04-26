// Header de l'application affichant le nom de l'utilisateur et un bouton de déconnexion.
interface HeaderProps {
    userFullName: string
    isAuthenticated: boolean
    onLogout: () => void
}

const Header = ({ userFullName, isAuthenticated, onLogout }: HeaderProps) => {
    return (
        <header className="app-header">
            <div className="logo">SchooInc</div>
            {isAuthenticated && (
                <div className="user-actions">
                    <span>{userFullName}</span>
                    <button onClick={onLogout}>Déconnexion</button>
                </div>
            )}
        </header>
    )
}

export default Header