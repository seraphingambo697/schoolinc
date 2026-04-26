import { gql } from '@apollo/client'

export const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        email
        pseudo
        role
      }
    }
  }
`

export const REGISTER_MUTATION = gql`
  mutation Register($email: String!, $pseudo: String!, $password: String!, $role: String!) {
    register(email: $email, pseudo: $pseudo, password: $password, role: $role) {
      token
      user {
        id
        email
        pseudo
        role
      }
    }
  }
`