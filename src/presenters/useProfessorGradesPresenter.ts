// Presenter pour les notes d'un cours (et éventuellement d'un étudiant) avec statistiques.
// Calcule médiane, min, max.
import { useQuery } from '@apollo/client/react'
import { useMemo } from 'react'
import { GET_COURSE_GRADES } from '../api/graphql/queries/grades'
import type { ProfessorGradesViewModel } from '../models/ViewModels/ProfessorGradesViewModel'
import type { Grade } from '../models/Grade'

export const useProfessorGradesPresenter = (courseId: string, studentId?: string) => {
    const { data, loading, error } = useQuery(GET_COURSE_GRADES, {
        variables: { courseId, studentId },
    })

    const grades: Grade[] = data?.courseGrades ?? []

    const stats = useMemo(() => {
        if (grades.length === 0) return null
        const values = grades.map((g) => g.value).sort((a, b) => a - b)
        const mid = Math.floor(values.length / 2)
        const median = values.length % 2 !== 0 ? values[mid] : (values[mid - 1] + values[mid]) / 2
        return {
            median,
            min: values[0],
            max: values[values.length - 1],
        }
    }, [grades])

    const viewModel: ProfessorGradesViewModel = {
        grades,
        stats,
        loading,
        error: error?.message ?? null,
    }

    return viewModel
}