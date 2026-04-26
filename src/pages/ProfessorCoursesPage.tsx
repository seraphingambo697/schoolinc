// Page de gestion des cours pour le professeur.
// Utilise le Presenter useProfessorCoursesPresenter.

import { useProfessorCoursesPresenter } from '../presenters/useProfessorCoursesPresenter'
import CourseTable from '../components/professor/CourseTable'

const ProfessorCoursesPage = () => {
    const { viewModel, deleteCourse } = useProfessorCoursesPresenter()

    return (
        <div>
            <h1>Gestion des cours</h1>
            {viewModel.loading && <p>Chargement...</p>}
            {viewModel.error && <p className="error">{viewModel.error}</p>}
            <CourseTable courses={viewModel.courses} onDelete={deleteCourse} />
        </div>
    )
}

export default ProfessorCoursesPage