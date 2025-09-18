import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders ,HttpParams } from '@angular/common/http';
import { TaskResponseItem } from '../model/task.model'; 
import { TaskApiResponse } from '../model/task.model';
import { Observable } from 'rxjs';
import { TaskDetails } from '../model/task.model';
 

@Injectable({
  providedIn: 'root',
})
export class TaskService {
    private readonly GetAllTaskUrl                    = 'http://49.50.68.178:8081/GetAllTask';
    private readonly GetAllAssignTaskUrl              = 'http://49.50.68.178:8081/GetAllAssignTask';
    private readonly GetAllCommentTaskUrl             = 'http://49.50.68.178:8081/GetAllCommentTask';
    private readonly GetTaskByIDUrl                   = 'http://49.50.68.178:8081/GetTaskByID';
    private readonly GetMailByIDUrl                   = 'http://49.50.68.178:8081/TaskEmail'
    private readonly GetTaskEmailAttachmentByIDUrl    = 'http://49.50.68.178:8081/TaskEmailAttachment'
    private readonly GetTaskDocAttachmentByIDUrl      = 'http://49.50.68.178:8081/TaskDocAttachment' 
    private readonly DownloadDocURL                   = 'http://49.50.68.178:8081/DownloadDoc'
    private readonly DownloadtemplateURL              = 'http://49.50.68.178:8081/Downloadtemplate'
    private readonly TaskStatusListURL                = 'http://49.50.68.178:8081/TaskStatusList'
    private readonly ChangeTaskStatusURL              = 'http://49.50.68.178:8081/ChangeTaskStatus'
    private readonly TaskCommentListURL               = 'http://49.50.68.178:8081/TaskCommentList'
    private readonly TaskCommentAddURL                = 'http://49.50.68.178:8081/AddTaskComment'
    private readonly TaskAssignmentListURL            = 'http://49.50.68.178:8081/TaskAssignmentList'
    private readonly TaskAddAssignmentURL             = 'http://49.50.68.178:8081/UpdTaskAssignment'
    private readonly NewTaskUrl                       = 'http://49.50.68.178:8081/NewTask'
    private readonly UploadDocUrl                     = 'http://49.50.68.178:8081/uploadDoc'
    private readonly DeleteTaskUrl                    = 'http://49.50.68.178:8081/DeleteTask'
    private readonly TaskDocListURL                   = 'http://49.50.68.178:8081/TaskDocumentList' 
    private readonly AssignTaskMailUrl                = 'http://49.50.68.178:8081/api/Notification/SendNewTaskAssignMail'
    private readonly GetCustomerUrl                   = 'http://49.50.68.178:8081/GetCustomer'
    private readonly DashboardPart1Url                = 'http://49.50.68.178:8081/DashboardPart1'
    private readonly DashboardPart1Ur2                = 'http://49.50.68.178:8081/DashboardPart2'
    private readonly DashboardPart1Ur3                = 'http://49.50.68.178:8081/DashboardPart3'
    private readonly DashboardPart1Ur4                = 'http://49.50.68.178:8081/DashboardPart4' 
    private readonly DashboardPart1Ur5                = 'http://49.50.68.178:8081/DashboardPart5'
    private readonly DashboardPart1Ur6                = 'http://49.50.68.178:8081/DashboardPart6'
    private readonly DashboardPart1Ur7                = 'http://49.50.68.178:8081/DashboardPart7'
    private readonly uploadTaskDoc                     = 'http://49.50.68.178:8081/uploadTaskDoc'


    private readonly loadAnalyticspart1Url                = 'http://49.50.68.178:8081/AnalyticsPart1'
    private readonly loadAnalyticspart2Url                = 'http://49.50.68.178:8081/AnalyticsPart2'
    private readonly loadAnalyticspart3Url                = 'http://49.50.68.178:8081/AnalyticsPart3'
    private readonly loadAnalyticspart4Url                = 'http://49.50.68.178:8081/AnalyticsPart4'
    private readonly loadAnalyticspart5Url                = 'http://49.50.68.178:8081/AnalyticsPart5'
    private readonly loadAnalyticspart6Url                = 'http://49.50.68.178:8081/AnalyticsPart6'
    private readonly HQUrl                                = 'http://49.50.68.178:8081/HQ'
    private readonly TeamFeedUrl                          = 'http://49.50.68.178:8081/TeamFeed'
    private readonly AgentqueueUrl                        = 'http://49.50.68.178:8081/Agentqueue'
    private readonly TeamqueueUrl                         = 'http://49.50.68.178:8081/Teamqueue'
    private readonly ProjectAssignUrl                     = 'http://49.50.68.178:8081/ProjectAssign'
    private readonly ProjectAssignUpdateUrl               = 'http://49.50.68.178:8081/ProjectAssignUpdate'


    constructor(private http: HttpClient) {}


    loadAllTask(): Observable<{ response: { result: TaskResponseItem[] } }> {
      const token = localStorage.getItem('token');
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`
      });  
      return this.http.get<{ response: { result: TaskResponseItem[] } }>(this.GetAllTaskUrl, { headers });
    }
    

    loadAllAssignTask(): Observable<{ response: { result: TaskResponseItem[] } }> {
      const token = localStorage.getItem('token');
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`
      }); 
      return this.http.get<{ response: { result: TaskResponseItem[] } }>(this.GetAllAssignTaskUrl, { headers });
    }
    
    loadAllCommentTask(): Observable<{ response: { result: TaskResponseItem[] } }> {
      const token = localStorage.getItem('token');
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`
      }); 
      return this.http.get<{ response: { result: TaskResponseItem[] } }>(this.GetAllCommentTaskUrl, { headers });
    }


    loadTaskByID(taskId: number): Observable<TaskApiResponse> {
      const token = localStorage.getItem('token');
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`  // Use backticks for interpolation
      });
    
      const urlWithParams = `${this.GetTaskByIDUrl}?Id=${taskId}`;
      return this.http.get<TaskApiResponse>(urlWithParams, { headers });
    }
    

    loadMailByID(taskId: number): Observable<any> {
      const token = localStorage.getItem('token');
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`  // Use backticks here
      });
    
      const urlWithParams = `${this.GetMailByIDUrl}?Id=${taskId}`; 
      return this.http.get<any>(urlWithParams, { headers });
    }
    
    loadMailAttachmentByID(taskId: number): Observable<any> {
      const token = localStorage.getItem('token');
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`  // Corrected to use backticks
      });
    
      const urlWithParams = `${this.GetTaskEmailAttachmentByIDUrl}?Id=${taskId}`; 
      return this.http.get<any>(urlWithParams, { headers });
    }
    
    loadDocByID(taskId: number): Observable<any> {
      const token = localStorage.getItem('token');
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`  // Corrected: backticks used for string interpolation
      });
    
      const urlWithParams = `${this.GetTaskDocAttachmentByIDUrl}?Id=${taskId}`; 
      return this.http.get<any>(urlWithParams, { headers });
    }
    


    DownloadDoc(filename: string): Observable<Blob> {
      const token = localStorage.getItem('token');
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`  // Use backticks for token interpolation
      });
    
      const urlWithParams = `${this.DownloadDocURL}?filename=${filename}`; 
      return this.http.get(urlWithParams, { headers, responseType: 'blob' });
    }
    

    DownloadTemplate(filename: string): Observable<Blob> {
      const token = localStorage.getItem('token');
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`  // Use backticks for token interpolation
      });
    
      const urlWithParams = `${this.DownloadtemplateURL}?filename=${filename}`; 
      return this.http.get(urlWithParams, { headers, responseType: 'blob' });
    }
    


    loadAllStatusByID(taskId: number): Observable<any> {
      const token = localStorage.getItem('token');
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`  // Corrected: use backticks
      });
    
      const urlWithParams = `${this.TaskStatusListURL}?Id=${taskId}`; 
      return this.http.get<any>(urlWithParams, { headers });
    }
    


    ChangeTaskStatus(taskId: number, statusId: number): Observable<any> {
      const token = localStorage.getItem('token');
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`  // Fixed: use backticks for interpolation
      });
    
      const urlWithParams = `${this.ChangeTaskStatusURL}?Id=${taskId}&statusId=${statusId}`;
      return this.http.get<any>(urlWithParams, { headers });
    }
    

    loadAllcommentID(taskId: number): Observable<any> {
      const token = localStorage.getItem('token');
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`  // ✅ Use backticks for template literal
      });
    
      const urlWithParams = `${this.TaskCommentListURL}?Id=${taskId}`; 
      return this.http.get<any>(urlWithParams, { headers });
    }
    

    AddcommentTask(taskId: number, Comment: string): Observable<any> {
      const userName = localStorage.getItem('userName');
      const token = localStorage.getItem('token');
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`  // ✅ Use backticks for proper interpolation
      });
    
      // Properly encode user input to avoid URL issues
      const urlWithParams = `${this.TaskCommentAddURL}?Id=${taskId}&who=${encodeURIComponent(userName || '')}&Comment=${encodeURIComponent(Comment)}`;
    
      return this.http.get<any>(urlWithParams, { headers });
    }
    
    loadAllAssinment(taskId: number): Observable<any> {
      const token = localStorage.getItem('token');
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`  // ✅ Use backticks for interpolation
      });
    
      const urlWithParams = `${this.TaskAssignmentListURL}?Id=${taskId}`; 
      return this.http.get<any>(urlWithParams, { headers });
    }
    

    AssignmentTask(taskId: number, userId: number): Observable<any> {
      const userName = localStorage.getItem('userName');
      const token = localStorage.getItem('token');
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`  // ✅ Corrected interpolation with backticks
      });
    
      // 🔐 Safely encode query parameters
      const urlWithParams = `${this.TaskAddAssignmentURL}?Id=${taskId}&whoAssign=${encodeURIComponent(userName || '')}&ToWhomassign=${userId}`;
      return this.http.get<any>(urlWithParams, { headers });
    }
    


    NewTask(task: TaskDetails): Observable<any> { 
      const token = localStorage.getItem('token');
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`  // ✅ Corrected: use backticks for interpolation
      });
    
      return this.http.post<any>(this.NewTaskUrl, task, { headers });
    } 



    uploadDoc(formData: FormData, taskId: number): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`
        // DO NOT manually set 'Content-Type' when sending FormData
      });
    
      const urlWithParams = `${this.UploadDocUrl}?taskId=${taskId}`;  
      return this.http.post<any>(urlWithParams, formData, { headers });
    }

    uploadTaskExcel(formData: FormData): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`
        // DO NOT manually set 'Content-Type' when sending FormData
      });
    
      const urlWithParams = `${this.uploadTaskDoc}`;  
      return this.http.post<any>(urlWithParams, formData, { headers });
    }

    loadAllDocument(taskId: number): Observable<any> {
      const token = localStorage.getItem('token');
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`  // ✅ Use backticks for interpolation
      });
    
      const urlWithParams = `${this.TaskDocListURL}?Id=${taskId}`; 
      return this.http.get<any>(urlWithParams, { headers });
    }

     DeleteTask(taskId: number): Observable<any>
    {
      const token = localStorage.getItem('token');
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`  
      });

      const urlWithParams = `${this.DeleteTaskUrl}?Id=${taskId}`; 
      return this.http.get<any>(urlWithParams, { headers }); 
    }
     

    AssignedTaskEmail(taskid: number) { 
      const url = `${this.AssignTaskMailUrl}`; 
      const params = new HttpParams()
          .set('taskid', taskid); 
      // If your backend expects headers
      return this.http.post(url,  null, { params });  
    }



    loadAllContact(type: string): Observable<any> {
      const token = localStorage.getItem('token');
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`  // ✅ Use backticks for interpolation
      });
    
      const urlWithParams = `${this.GetCustomerUrl}?Type=${type}`; 
      return this.http.get<any>(urlWithParams, { headers });
    }






    loadDashboardPart1(): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      });
    
      return this.http.get<any>(this.DashboardPart1Url, { headers });
    }

    loadDashboardPart2(): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      });
    
      return this.http.get<any>(this.DashboardPart1Ur2, { headers });
    }
    
    loadDashboardPart3(): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      });
    
      return this.http.get<any>(this.DashboardPart1Ur3, { headers });
    }

    loadDashboardPart4(): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      });
    
      return this.http.get<any>(this.DashboardPart1Ur4, { headers });
    }
    


    loadDashboardPart5(): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      });
    
      return this.http.get<any>(this.DashboardPart1Ur5, { headers });
    }


    loadDashboardPart6(): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      });
    
      return this.http.get<any>(this.DashboardPart1Ur6, { headers });
    }

    loadDashboardPart7(): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      });
    
      return this.http.get<any>(this.DashboardPart1Ur7, { headers });
    } 


    //--========================================================================--
    loadAnalytics1(value :string,type :string): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      }); 
      const urlWithParams = `${this.loadAnalyticspart1Url}?val=${value}&Type=${type}`; 
      return this.http.get<any>(urlWithParams, { headers }); 
    }


    loadAnalytics2(value :string,type :string): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      }); 
      const urlWithParams = `${this.loadAnalyticspart2Url}?val=${value}&Type=${type}`; 
      return this.http.get<any>(urlWithParams, { headers }); 
    }

    loadAnalytics3(value :string,type :string): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      }); 
      const urlWithParams = `${this.loadAnalyticspart3Url}?val=${value}&Type=${type}`; 
      return this.http.get<any>(urlWithParams, { headers }); 
    }


    loadAnalytics4(value :string,type :string): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      }); 
      const urlWithParams = `${this.loadAnalyticspart4Url}?val=${value}&Type=${type}`; 
      return this.http.get<any>(urlWithParams, { headers }); 
    }



    loadAnalytics5(value :string,type :string): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      }); 
      const urlWithParams = `${this.loadAnalyticspart5Url}?val=${value}&Type=${type}`; 
      return this.http.get<any>(urlWithParams, { headers }); 
    }


    loadAnalytics6(value :string,type :string): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      }); 
      const urlWithParams = `${this.loadAnalyticspart6Url}?val=${value}&Type=${type}`; 
      return this.http.get<any>(urlWithParams, { headers }); 
    }



    loadHQ(): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      }); 
      const urlWithParams = `${this.HQUrl}`; 
      return this.http.get<any>(urlWithParams, { headers }); 
    }

    loadTeamFeed(): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      }); 
      const urlWithParams = `${this.TeamFeedUrl}`; 
      return this.http.get<any>(urlWithParams, { headers }); 
    }

    loadAgentqueue(): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      }); 
      const urlWithParams = `${this.AgentqueueUrl}`; 
      return this.http.get<any>(urlWithParams, { headers }); 
    }

    loadTeamqueue(): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      }); 
      const urlWithParams = `${this.TeamqueueUrl}`; 
      return this.http.get<any>(urlWithParams, { headers }); 
    }


    loadProjASSIGN(): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      }); 
      const urlWithParams = `${this.ProjectAssignUrl}`; 
      return this.http.get<any>(urlWithParams, { headers }); 
    }

    updateProjASSIGN(Developer :string,ProjDetail :string): Observable<any> {
      const token = localStorage.getItem('token');
    
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      }); 
      const urlWithParams = `${this.ProjectAssignUpdateUrl}?Developer=${Developer}&ProjDetail=${ProjDetail}`; 
      return this.http.get<any>(urlWithParams, { headers }); 
    }
    
}
