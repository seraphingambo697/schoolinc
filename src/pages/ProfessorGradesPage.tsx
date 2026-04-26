// Page de consultation des notes par le professeur, avec statistiques.
// Pour simplifier, on fixe un courseId (à remplacer par une sélection réelle).

import { useProfessorGradesPresenter } from '../presenters/useProfessorGradesPresenter'
import GradeStats from '../components/professor/GradeStats'

const EXAMPLE_COURSE_ID = '1' // À remplacer par un sélecteur

const ProfessorGradesPage = () => {
    const viewModel = useProfessorGradesPresenter(EXAMPLE_COURSE_ID)

    if (viewModel.loading) return <p>Chargement...</p>
    if (viewModel.error) return <p className="error">{viewModel.error}</p>

    return (
        <div>
            <h1>Notes du cours {EXAMPLE_COURSE_ID}</h1>
            <GradeStats stats={viewModel.stats} />
            <table>
                <thead>
                    <tr>
                        <th>Étudiant</th>
                        <th>Note</th>
                    </tr>
                </thead>
                <tbody>
                    {viewModel.grades.map((grade) => (
                        <tr key={grade.id}>
                            <td>{grade.studentId}</td>
                            <td>{grade.value}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default ProfessorGradesPage