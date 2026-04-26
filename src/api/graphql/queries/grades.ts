import { gql } from '@apollo/client'

export const GET_STUDENT_GRADES = gql`
  query GetStudentGrades($studentId: ID!) {
    studentGrades(studentId: $studentId) {
      id
      value
      courseId
      course {
        id
        name
      }
    }
  }
`

export const GET_COURSE_GRADES = gql`
  query GetCourseGrades($courseId: ID!, $studentId: ID) {
    courseGrades(courseId: $courseId, studentId: $studentId) {
      id
      value
      studentId
      courseId
      student {
        id
        pseudo
      }
    }
  }
`