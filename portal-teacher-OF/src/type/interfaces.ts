import type { User, UserList } from "./User-interface";

export interface IAuthServices{
    loginUser(payload:User):Promise<any>;
    logOut():Promise<void>;
    getCurrentUser():Promise<any>;
}

export interface IuserList{
    getAllUsers():Promise<UserList[]>;
}

export interface UserOptions{
    role?:string;
    filterByName?:string;
}

export interface IApiResponse<T>{
    data?:T;
    error?:{
        message:string;
        code?:string;
    };
}