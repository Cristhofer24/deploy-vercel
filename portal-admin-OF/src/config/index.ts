export const config = {
  api: {
    baseUrl: import.meta.env.PUBLIC_API_AUTH,
    API_USERS: import.meta.env.PUBLIC_API_USERS,
    API_MAIL: import.meta.env.PUBLIC_API_MAIL,
    API_INVITE: import.meta.env.PUBLIC_API_INVITE,
    API_COURSE: import.meta.env.PUBLIC_API_COURSE,
    API_ORGANIZATIONS: import.meta.env.PUBLIC_API_ORGANIZATIONS
  },
  url: {
    Register_url: import.meta.env.PUBLIC_URL_REGISTER,
    Register_url_organization: import.meta.env.PUBLIC_URL_REGISTER_ORGANIZATION,
  },
  auth: {
    tokenKey: 'auth_token',
  },
  ApiKeys: {
    APIKEY:import.meta.env.PUBLIC_API_KEY,
  },

} as const;

export type Config = typeof config;
