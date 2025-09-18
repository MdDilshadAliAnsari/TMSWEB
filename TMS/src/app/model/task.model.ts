export interface TaskDetails {
  taskid          : number;
  taskserialno    : string;
  projectid       : number;
  description     : string;
  taskspriorityid : number;
  taskcategoryid  : number;
  duedate         : string;
  userid          : number;
  isdeleted       : number;
  createdby       : number;
  createdon       : string;
  updatedby       : number;
  updatedon       : string;
}

export interface TaskResponseItem {
  mainId              : number;
  senderEmail         : string;
  status              : string;
  StatusId            : number;
  categoryName        : string;
  projectName         : string;
  priorityDescription : string; 
  category            : string;
  priority            : string;
  assign              : string;  
  task                : TaskDetails;
}

 
export interface TaskApiResponse {
  response: {
    result: TaskResponseItem[];
  };
}