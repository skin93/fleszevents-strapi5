import { gql } from "graphql-request";
export const PATRONAGES_QUERY = gql`
  query patronagesQuery {
    patronages(sort: "createdAt:asc", pagination: { limit: -1 }) {
      documentId
      name
      cover {
        alternativeText
        url
        width
        height
        blurDataURL
      }
    }
  }
`;
