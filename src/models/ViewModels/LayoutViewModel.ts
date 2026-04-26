// ViewModel pour le layout principal (liens de navigation, identité...).
export interface NavigationLink {
    label: string
    path: string
}

export interface LayoutViewModel {
    userFullName: string
    userRole: 'STUDENT' | 'PROFESSOR'
    navigationLinks: NavigationLink[]
    isAuthenticated: boolean
}