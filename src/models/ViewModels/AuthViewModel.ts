import type { User } from "../User"

// ViewModel pour l'authentification, prêt à être consommé par les composants.
export interface AuthViewModel {
    isAuthenticated: boolean
    currentUser: User | null
    loading: boolean
    error: string | null
}