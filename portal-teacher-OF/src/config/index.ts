export const config = {
    api: {
        API_URL: import.meta.env.PUBLIC_API_URL,
        API_AUTH: import.meta.env.PUBLIC_API_AUTH,
        API_USERS: import.meta.env.PUBLIC_API_USERS,
        API_ATTENDANCE: import.meta.env.PUBLIC_API_ATTENDANCE,
        API_COURSES: import.meta.env.PUBLIC_API_COURSES,
        API_SENDMAIL: import.meta.env.PUBLIC_API_SENDMAIL,
        API_ORGANIZACIONES: import.meta.env.PUBLIC_API_ORGANIZACIONES,
    },
    auth: {
        tokenKey: 'auth_token', 
    }
} as const;

export type Config = typeof config;
