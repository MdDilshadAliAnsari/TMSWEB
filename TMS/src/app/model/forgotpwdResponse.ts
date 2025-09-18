
export interface forgotpwdResponse {
  response: {
    userData: {
      username: string;
      pwd: string;
      emailid: string;
      mobileno?: string;
    }
  }
}