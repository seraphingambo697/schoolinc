// Slice Redux pour les notes (éventuellement vide, pour extensions futures).
import { createSlice } from '@reduxjs/toolkit'

interface GradesState {
    // à définir selon les besoins
}

const initialState: GradesState = {}

const gradesSlice = createSlice({
    name: 'grades',
    initialState,
    reducers: {},
})

export default gradesSlice.reducer