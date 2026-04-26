import { gql } from '@apollo/client'

export const CREATE_GRADE = gql`
  mutation CreateGrade($courseId: ID!, $studentId: ID!, $value: Float!) {
    createGrade(courseId: $courseId, studentId: $studentId, value: $value) {
      id
      value
      courseId
      studentId
    }
  }
`

export const UPDATE_GRADE = gql`
  mutation UpdateGrade($id: ID!, $value: Float!) {
    updateGrade(id: $id, value: $value) {
      id
      value
    }
  }
`

export const DELETE_GRADE = gql`
  mutation DeleteGrade($id: ID!) {
    deleteGrade(id: $id)
  }
`