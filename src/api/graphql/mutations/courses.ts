import { gql } from '@apollo/client'

export const CREATE_COURSE = gql`
  mutation CreateCourse($name: String!) {
    createCourse(name: $name) {
      id
      name
      teacherId
    }
  }
`

export const UPDATE_COURSE = gql`
  mutation UpdateCourse($id: ID!, $name: String!) {
    updateCourse(id: $id, name: $name) {
      id
      name
    }
  }
`

export const DELETE_COURSE = gql`
  mutation DeleteCourse($id: ID!) {
    deleteCourse(id: $id)
  }
`

export const ADD_STUDENT_TO_COURSE = gql`
  mutation AddStudentToCourse($courseId: ID!, $studentId: ID!) {
    addStudentToCourse(courseId: $courseId, studentId: $studentId) {
      id
    }
  }
`