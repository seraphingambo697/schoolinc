// Tableau de bord de l'étudiant.
// Affiche la liste des notes avec possibilité de filtrer par cours.

import { useAppSelector } from '../app/hooks'
import type { RootState } from '../app/store'
import { useStudentGradesPresenter } from '../presenters/useStudentGradesPresenter'
import GradeList from '../components/student/GradeList'

const StudentPage = () => {
    const user = useAppSelector((state: RootState) => state.auth.user)
    if (!user) return <p>Redirection...</p>

    const { viewModel, setSelectedCourse } = useStudentGradesPresenter(user.id)

    return (
        <div>
            <h1>Bienvenue, {user.pseudo}</h1>
            <div>
                <label>Filtrer par cours : </label>
                <select onChange={(e) => setSelectedCourse(e.target.value || null)}>
                    <option value="">Tous</option>
                    {viewModel.availableCourses.map((course) => (
                        <option key={course.id} value={course.id}>{course.name}</option>
                    ))}
                </select>
            </div>
            <GradeList grades={viewModel.grades} loading={viewModel.loading} error={viewModel.error} />
        </div>
    )
}

export default StudentPage