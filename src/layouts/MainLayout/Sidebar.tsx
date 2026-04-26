// Barre latérale de navigation, affichant les liens selon le rôle.
import { NavLink } from 'react-router-dom'
import type { NavigationLink } from '../../models/ViewModels/LayoutViewModel'

interface SidebarProps {
    links: NavigationLink[]
}

const Sidebar = ({ links }: SidebarProps) => {
    return (
        <nav className="sidebar">
            <ul>
                {links.map((link) => (
                    <li key={link.path}>
                        <NavLink to={link.path} className={({ isActive }) => (isActive ? 'active' : '')}>
                            {link.label}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default Sidebar