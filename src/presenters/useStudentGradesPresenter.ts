// Presenter pour les notes d'un étudiant.
// Il utilise Apollo (useQuery) pour récupérer les données,
// puis construit le ViewModel avec filtrage par cours.
import { useState, useMemo, useCallback } from 'react'
import { useQuery } from '@apollo/client/react'
import { GET_STUDENT_GRADES } from '../api/graphql/queries/grades'
import type { GradeItem, StudentGradesViewModel } from '../models/ViewModels/StudentGradesViewModel'
import type { Course } from '../models/Course'

interface GradeWithCourse {
    id: string
    value: number
    courseId: string
    course: Course
}

export const useStudentGradesPresenter = (studentId: string, initialCourseId?: string) => {
    const { data, loading, error } = useQuery(GET_STUDENT_GRADES, {
        variables: { studentId },
    })
    const [selectedCourseId, setSelectedCourseId] = useState<string | null>(initialCourseId ?? null)

    const allGrades: GradeWithCourse[] = data?.studentGrades ?? []

    // Liste des cours uniques extraite des notes
    const availableCourses: Course[] = useMemo(() => {
        return allGrades
            .map((g) => g.course)
            .filter((c, i, arr) => arr.findIndex((x) => x.id === c.id) === i)
    }, [allGrades])

    // Filtrage des notes selon le cours sélectionné
    const grades: GradeItem[] = useMemo(() => {
        return allGrades
            .filter((g) => !selectedCourseId || g.courseId === selectedCourseId)
            .map((g) => ({
                courseName: g.course.name,
                gradeValue: g.value,
                courseId: g.courseId,
            }))
    }, [allGrades, selectedCourseId])

    const setSelectedCourse = useCallback((courseId: string | null) => {
        setSelectedCourseId(courseId)
    }, [])

    const viewModel: StudentGradesViewModel = {
        grades,
        availableCourses,
        selectedCourseId,
        loading,
        error: error?.message ?? null,
    }

    return { viewModel, setSelectedCourse }
}