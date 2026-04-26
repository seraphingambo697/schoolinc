// Page d'inscription.
// Similaire à LoginPage, avec champ supplémentaire pour le pseudo et le rôle.
import { useState } from 'react'
import { useAuthPresenter } from '../presenters/useAuthPresenter'
import Button from '../components/common/Button'
import Input from '../components/common/Input'

const RegisterPage = () => {
    const { viewModel, handleRegister } = useAuthPresenter()
    const [email, setEmail] = useState('')
    const [pseudo, setPseudo] = useState('')
    const [password, setPassword] = useState('')
    const [role, setRole] = useState('STUDENT')

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        handleRegister(email, pseudo, password, role)
    }

    return (
        <form onSubmit={onSubmit}>
            <h2>Inscription</h2>
            {viewModel.error && <p className="error">{viewModel.error}</p>}
            <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Input type="text" placeholder="Pseudo" value={pseudo} onChange={(e) => setPseudo(e.target.value)} required />
            <Input type="password" placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="STUDENT">Étudiant</option>
                <option value="PROFESSOR">Professeur</option>
            </select>
            <Button label="S'inscrire" type="submit" disabled={viewModel.loading} />
            <p>
                Déjà un compte ? <a href="/login">Se connecter</a>
            </p>
        </form>
    )
}

export default RegisterPage