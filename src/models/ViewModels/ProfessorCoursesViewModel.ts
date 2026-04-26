// ViewModel pour la gestion des cours par le professeur.
// ViewModel pour la gestion des cours par le professeur.
import type { Course } from '../Course'

export interface ProfessorCoursesViewModel {
    courses: Course[]
    loading: boolean
    error: string | null
}