// Presenter pour la gestion des cours (professeur).
// Il fournit la liste des cours et les actions CRUD via des mutations Apollo.
import { useQuery, useMutation } from '@apollo/client/react'
import { GET_COURSES, DELETE_COURSE } from '../api/graphql/queries/courses' // DELETE_COURSE est une mutation mais importée
import type { ProfessorCoursesViewModel } from '../models/ViewModels/ProfessorCoursesViewModel'

export const useProfessorCoursesPresenter = () => {
    const { data, loading, error, refetch } = useQuery(GET_COURSES)
    const [deleteCourseMutation] = useMutation(DELETE_COURSE)

    const viewModel: ProfessorCoursesViewModel = {
        courses: data?.courses ?? [],
        loading,
        error: error?.message ?? null,
    }

    const deleteCourse = async (id: string) => {
        await deleteCourseMutation({ variables: { id } })
        refetch()
    }

    return { viewModel, deleteCourse, refetch }
}