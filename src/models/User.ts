// Modèle représentant un utilisateur (étudiant ou professeur).
export interface User {
    id: string
    email: string
    pseudo: string
    role: 'STUDENT' | 'PROFESSOR'
}