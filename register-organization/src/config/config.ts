export const config = {
    api: {
      API_USERS: import.meta.env.PUBLIC_API_USERS
    },
    ApiKeys: {
      APIKEY:import.meta.env.PUBLIC_API_KEY,
    },
  
  } as const;
  
  export type Config = typeof config;
  