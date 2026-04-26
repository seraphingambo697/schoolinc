// Champ de saisie réutilisable.
interface InputProps {
    type?: string
    placeholder?: string
    value: string
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    required?: boolean
}

const Input = ({ type = 'text', placeholder, value, onChange, required }: InputProps) => (
    <input type={type} placeholder={placeholder} value={value} onChange={onChange} required={required} />
)

export default Input