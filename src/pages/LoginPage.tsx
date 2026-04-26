// Page de connexion.
// Utilise le Presenter d'authentification pour soumettre le formulaire.

import { useState } from 'react'
import { useAuthPresenter } from '../presenters/useAuthPresenter'
import Button from '../components/common/Button'
import Input from '../components/common/Input'

const LoginPage = () => {
    const { viewModel, handleLogin } = useAuthPresenter()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        handleLogin(email, password)
    }

    return (
        <form onSubmit={onSubmit}>
            <h2>Connexion</h2>
            {viewModel.error && <p className="error">{viewModel.error}</p>}
            <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Input type="password" placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <Button label="Se connecter" type="submit" disabled={viewModel.loading} />
            <p>
                Pas de compte ? <a href="/register">Créer un compte</a>
            </p>
        </form>
    )
}

export default LoginPage