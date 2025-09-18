export class User {
    constructor(
      public userid: number = 0,
      public username: string = '',
      public pwd: string = '', 
      public roleid: number = 0,
      public firstname: string = '',
      public lastname: string = '',
      public emailid: string = '',
      public mobileno: string = '',
      public pwdexpirtydate: Date = new Date(),
      public incorrectlogins: number = 0,
      public logintime: Date = new Date(),
      public dormantstatus: number = 0,
      public isdeleted: number = 0,
      public createdby: number = 0,
      public createdon: Date = new Date(),
      public updatedby: number = 0,
      public updatedon: Date = new Date()
    ) {}
  }
  