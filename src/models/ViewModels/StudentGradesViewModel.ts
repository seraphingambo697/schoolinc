// ViewModel pour l'affichage des notes d'un étudiant.
// ViewModel pour l'affichage des notes d'un étudiant.
import type { Course } from '../Course'

export interface GradeItem {
    courseName: string
    gradeValue: number
    courseId: string
}

export interface StudentGradesViewModel {
    grades: GradeItem[]
    availableCourses: Course[]         // pour le filtrage
    selectedCourseId: string | null
    loading: boolean
    error: string | null
}