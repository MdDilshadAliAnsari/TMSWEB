// src/app/models/login-response.ts
export interface LoginResponse {
    token: string;
    refreshToken: string; 
    expiresInMint:number;
    userName: string; 
    userRole:string;
  } 

  