// Bouton générique réutilisable.
interface ButtonProps {
    label: string
    onClick?: () => void
    type?: 'button' | 'submit'
    disabled?: boolean
}

const Button = ({ label, onClick, type = 'button', disabled }: ButtonProps) => (
    <button type={type} onClick={onClick} disabled={disabled}>
        {label}
    </button>
)

export default Button