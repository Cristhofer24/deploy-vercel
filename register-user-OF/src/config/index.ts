export const config = {
  api: {
    apiUrl: import.meta.env.PUBLIC_API_URL,
    apiOrganizations: import.meta.env.PUBLIC_API_ORGANIZATIONS, 
  },
  urlembedding: import.meta.env.PUBLIC_URL_EMBEDDING,
  headers: {
    apiKeyHeader: "api-key", // nombre del header fijo
    apiKeyValue: import.meta.env.PUBLIC_API_KEY, 
  },
} as const;

export type Config = typeof config;
