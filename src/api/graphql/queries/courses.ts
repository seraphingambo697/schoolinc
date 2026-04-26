import { gql } from '@apollo/client'

export const GET_COURSES = gql`
  query GetCourses {
    courses {
      id
      name
      teacherId
    }
  }
`

export const GET_COURSE = gql`
  query GetCourse($id: ID!) {
    course(id: $id) {
      id
      name
      teacherId
      students {
        id
        pseudo
        email
      }
    }
  }
`

export const DELETE_COURSE = gql`
  mutation DeleteCourse($id: ID!) {
    deleteCourse(id: $id)
  }
`