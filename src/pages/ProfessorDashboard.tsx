// Tableau de bord du professeur, avec liens vers les sections.
import { Link } from 'react-router-dom'

const ProfessorDashboard = () => {
    return (
        <div>
            <h1>Tableau de bord Professeur</h1>
            <ul>
                <li><Link to="/professor/courses">Gestion des cours</Link></li>
                <li><Link to="/professor/grades">Consultation des notes</Link></li>
            </ul>
        </div>
    )
}

export default ProfessorDashboard