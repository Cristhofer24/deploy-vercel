export interface Invitation{
    invitationId:string;
    documentNumber:string;
    documentType:string;
    email:string;
    role: string;
   organizationId?: string; 
    status?:string;
    token?: string;
}