// Affichage d'un tableau de notes (utilisé par les étudiants).
// Affichage d'un tableau de notes (utilisé par les étudiants).
import type { GradeItem } from '../../models/ViewModels/StudentGradesViewModel'

interface GradeListProps {
    grades: GradeItem[]
    loading: boolean
    error: string | null
}

const GradeList = ({ grades, loading, error }: GradeListProps) => {
    if (loading) return <p>Chargement...</p>
    if (error) return <p className="error">{error}</p>
    return (
        <table>
            <thead>
                <tr>
                    <th>Cours</th>
                    <th>Note</th>
                </tr>
            </thead>
            <tbody>
                {grades.map((g, index) => (
                    <tr key={index}>
                        <td>{g.courseName}</td>
                        <td>{g.gradeValue}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

export default GradeList