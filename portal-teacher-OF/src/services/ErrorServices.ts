export class AppError extends Error {
    constructor(
        message: string,
        public code?: string,
        public status?: number
    ) {
        super(message);
        this.name = 'AppError';
    }
}

export const HandleApiError =(error:unknown): AppError =>{
    if(error instanceof AppError){
        return error
    }
    if(error instanceof AppError){
        return new  AppError(error.message)
    }
    
    return new AppError('Ocurrio un Error Inesperado');
}