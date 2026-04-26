// Affichage des statistiques d'un ensemble de notes (médiane, min, max).
interface GradeStatsProps {
    stats: { median: number; min: number; max: number } | null
}

const GradeStats = ({ stats }: GradeStatsProps) => {
    if (!stats) return null
    return (
        <div className="stats">
            <span>Médiane : {stats.median}</span>
            <span>Min : {stats.min}</span>
            <span>Max : {stats.max}</span>
        </div>
    )
}

export default GradeStats