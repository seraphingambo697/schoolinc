// ViewModel pour la consultation des notes par le professeur (avec statistiques).
// ViewModel pour la consultation des notes par le professeur (avec statistiques).
import type { Grade } from '../Grade';

export interface ProfessorGradesViewModel {
    grades: Grade[]
    stats: { median: number; min: number; max: number } | null
    loading: boolean
    error: string | null
}