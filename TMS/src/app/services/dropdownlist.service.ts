import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders  } from '@angular/common/http';
import { Observable,BehaviorSubject } from 'rxjs';


@Injectable({
    providedIn: 'root',
  })

  export class DropDownlistService
  { 
    private readonly TPRIORITYURL              = 'http://49.50.68.178:8081/MSTPRIORITY'; 
    private readonly TASKSTATUSURL             = 'http://49.50.68.178:8081/TASKSTATUS'; 
    private readonly TASKCATEGORYURL           = 'http://49.50.68.178:8081/TASKCATEGORY'; 
    private readonly DeveloperListURL          = 'http://49.50.68.178:8081/api/Login/DEVELOPER'; 
    private readonly CutomerListURL            = 'http://49.50.68.178:8081/api/Login/CUSTOMER';
    private readonly ALLUSERListURL            = 'http://49.50.68.178:8081/api/Login/ALLUSER';
    private readonly ALLPROJECTListURL         = 'http://49.50.68.178:8081/PROJECTLIST';


    constructor(private http: HttpClient) {}

    GetPopulatedropdown(type: string): Observable<any> {
        const token = localStorage.getItem('token'); // or sessionStorage.getItem('token');
        const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
      
        switch (type) { 
          case 'MSTPRIORITY':
            return this.http.get<any>(this.TPRIORITYURL, { headers })
          case 'TASKSTATUS':
            return this.http.get<any>(this.TASKSTATUSURL, { headers }); 
          case 'TASKCATEGORY':
            return this.http.get<any>(this.TASKCATEGORYURL, { headers }); 
          case 'Developer':
            return this.http.get<any>(this.DeveloperListURL, { headers }); 
          case 'CUSTOMER':
              return this.http.get<any>(this.CutomerListURL, { headers }); 
          case 'ALLUSER':
              return this.http.get<any>(this.ALLUSERListURL, { headers }); 
          case 'PROJECT':
                return this.http.get<any>(this.ALLPROJECTListURL, { headers }); 
            default:
                return this.http.get<any>(this.DeveloperListURL, { headers }); 
        }
      }
}