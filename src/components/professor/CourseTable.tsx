// Tableau listant les cours avec actions (suppression, édition, etc.)
// Tableau listant les cours avec actions (suppression, édition, etc.)
import type { Course } from '../../models/Course'

interface CourseTableProps {
    courses: Course[]
    onDelete?: (id: string) => void
}

const CourseTable = ({ courses, onDelete }: CourseTableProps) => {
    return (
        <table>
            <thead>
                <tr>
                    <th>Nom du cours</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {courses.map((course) => (
                    <tr key={course.id}>
                        <td>{course.name}</td>
                        <td>
                            {onDelete && (
                                <button onClick={() => onDelete(course.id)}>Supprimer</button>
                            )}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

export default CourseTable