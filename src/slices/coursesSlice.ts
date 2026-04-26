// Slice Redux pour la gestion des cours (cache local des cours, optionnel).
// Il peut être enrichi avec des thunks pour CRUD, mais ici on utilisera Apollo directement.
import { createSlice } from '@reduxjs/toolkit'
import type { Course } from '../models/Course'

interface CoursesState {
    list: Course[]
}

const initialState: CoursesState = {
    list: [],
}

const coursesSlice = createSlice({
    name: 'courses',
    initialState,
    reducers: {
        setCourses(state, action) {
            state.list = action.payload
        },
    },
})

export const { setCourses } = coursesSlice.actions
export default coursesSlice.reducer