import { gql } from '@apollo/client';

export const PRODUCTS_QUERY = gql`
  query Products {
    products {
      id
      name
      price
      description
      createdAt
    }
  }
`;

export const CREATE_PRODUCT_MUTATION = gql`
  mutation CreateProduct($data: CreateProductInput!) {
    createProduct(data: $data) {
      id
      name
      price
      description
      createdAt
    }
  }
`;

export const UPDATE_PRODUCT_MUTATION = gql`
  mutation UpdateProduct($data: UpdateProductInput!) {
    updateProduct(data: $data) {
      id
      name
      price
      description
      createdAt
    }
  }
`;

export const DELETE_PRODUCT_MUTATION = gql`
  mutation DeleteProduct($id: String!) {
    deleteProduct(id: $id) {
      id
      name
      price
      description
      createdAt
    }
  }
`;