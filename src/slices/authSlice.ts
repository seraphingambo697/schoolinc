// Slice Redux pour gérer l'authentification (token JWT et utilisateur connecté).
// Actions asynchrones : login, register.
// Action synchrone : logout.

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apolloClient } from '../api/apolloClient'
import { LOGIN_MUTATION, REGISTER_MUTATION } from '../api/graphql/mutations/auth'
import type { User } from '../models/User'

interface AuthState {
    token: string | null
    user: User | null
    loading: boolean
    error: string | null
}

const initialState: AuthState = {
    token: localStorage.getItem('token'),
    user: null,
    loading: false,
    error: null,
}

export const login = createAsyncThunk(
    'auth/login',
    async (credentials: { email: string; password: string }, { rejectWithValue }) => {
        try {
            const { data } = await apolloClient.mutate({
                mutation: LOGIN_MUTATION,
                variables: credentials,
            })
            localStorage.setItem('token', data.login.token)
            return { token: data.login.token, user: data.login.user }
        } catch (err: any) {
            return rejectWithValue(err.message)
        }
    }
)

export const register = createAsyncThunk(
    'auth/register',
    async (userData: { email: string; pseudo: string; password: string; role: string }, { rejectWithValue }) => {
        try {
            const { data } = await apolloClient.mutate({
                mutation: REGISTER_MUTATION,
                variables: userData,
            })
            localStorage.setItem('token', data.register.token)
            return { token: data.register.token, user: data.register.user }
        } catch (err: any) {
            return rejectWithValue(err.message)
        }
    }
)

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout(state) {
            state.token = null
            state.user = null
            localStorage.removeItem('token')
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => { state.loading = true; state.error = null })
            .addCase(login.fulfilled, (state, action) => {
                state.loading = false
                state.token = action.payload.token
                state.user = action.payload.user
            })
            .addCase(login.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload as string
            })
            .addCase(register.pending, (state) => { state.loading = true; state.error = null })
            .addCase(register.fulfilled, (state, action) => {
                state.loading = false
                state.token = action.payload.token
                state.user = action.payload.user
            })
            .addCase(register.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload as string
            })
    },
})

export const { logout } = authSlice.actions
export default authSlice.reducer