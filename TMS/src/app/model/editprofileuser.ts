  // editprofileuser.ts

export interface UsereditProfileResult {
  firstname: string;
  lastname: string;
  role: string;
  roleId: number;
  userName: string;
  emailId: string;
  mobileNo: string;
}

export interface UsereditProfileResponse {
  response: {
    result: UsereditProfileResult;
  };
}




export interface Role {
  roleid: number;
  rolename: string;
}

export interface RoleResponse {
  response: {
    result: Role[];
  }; 
}



//--------------------------Master page
export interface MasterPriority {
  taskspriorityid: number;
  name: string;
}
  
export interface Masterstatus {
  statusid: number;
  name: string;
}
  

export interface Mastercategory {
  taskcategoryid: number;
  name: string;
}
 
export interface Masterproject {
  projectid: number;
  projectname: string;
}

 