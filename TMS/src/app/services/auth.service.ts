import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders ,HttpParams } from '@angular/common/http';
import { User } from '../model/user';
import { LoginResponse } from '../model/login-response';
import { Observable,BehaviorSubject } from 'rxjs';
import { forgotpwdResponse } from '../model/forgotpwdResponse';
import { MenuItem } from '../model/MenuItem';
import { UserProfileResponse } from '../model/userprofile.model'; // Adjust path accordingly
import { ApiResponse  } from '../model/userprofile.model'; // Adjust path accordingly
import { UsereditProfileResponse } from '../model/editprofileuser';
import { RoleResponse } from '../model/editprofileuser';
 


@Injectable({
  providedIn: 'root',
})
export class AuthService {
  
  private readonly LoginapiUrl        = 'http://49.50.68.178:8081/api/Login/signin';
  private readonly signupUrl          = 'http://49.50.68.178:8081/api/Login/Register';
  private readonly forgetpwdUrl       = 'http://49.50.68.178:8081/api/Login/ForgetPwd';
  private readonly welcomeMailUrl     = 'http://49.50.68.178:8081/api/Notification/sendwelcomeMail'
  private readonly PasswordMailURL    = 'http://49.50.68.178:8081/api/Notification/sendPwdMail?'

  private readonly SuperAdminMenuURL  = 'http://49.50.68.178:8081/api/Menu/SuperAdminMenu'
  private readonly AdminMenulURL      = 'http://49.50.68.178:8081/api/Menu/AdminMenu'
  private readonly CustomerMenuURL    = 'http://49.50.68.178:8081/api/Menu/CustomerMenu'
  private readonly AgentMenuURL       = 'http://49.50.68.178:8081/api/Menu/AgentMenu'

  private readonly Changepwdurl        = 'http://49.50.68.178:8081/api/Login/ChangePwd'; 
  private readonly GetProfileurl       = 'http://49.50.68.178:8081/api/Login/GetProfile'; 
  private readonly GetProfileListurl   = 'http://49.50.68.178:8081/api/Login/GetProfileList'; 
  private readonly changepwdMailURL    = 'http://49.50.68.178:8081/api/Notification/sendnewPwdMail?'
  private readonly Deluserurl          = 'http://49.50.68.178:8081/api/Login/DelProfile'; 
  private readonly Edituserurl         = 'http://49.50.68.178:8081/api/Login/EditProfile'; 
  private readonly Roleurl             = 'http://49.50.68.178:8081/api/Login/GetRoleList'; 
  private readonly UpdateProfileurl    = 'http://49.50.68.178:8081/api/Login/UpdateProfile';


  private readonly MSTPRIORITYurl       = 'http://49.50.68.178:8081/MSTPRIORITY'; 
  private readonly TASKSTATUSurl        = 'http://49.50.68.178:8081/TASKSTATUS'; 
  private readonly TASKCATEGORYurl      = 'http://49.50.68.178:8081/TASKCATEGORY'; 
  private readonly PROJECTLISTurl       = 'http://49.50.68.178:8081/PROJECTLIST'; 

  private currentUserSubject = new BehaviorSubject<string | null>(null);
  Userprofile: User | null = null;
 


  constructor(private http: HttpClient) {}

  login(user: User): Observable<LoginResponse> {
    const headers = new HttpHeaders({
      accept: '*/*',
      'Content-Type': 'application/json', // corrected content type
    });

    return this.http.post<LoginResponse>(this.LoginapiUrl, user, { headers });
  }

  setUsername(username: string) {
    this.currentUserSubject.next(username);
    localStorage.setItem('username', username); // optional
  }   

  getUsername(): Observable<string | null> {
    return this.currentUserSubject.asObservable();
  }

  loadFromStorage() {
    const storedUsername = localStorage.getItem('username');
    if (storedUsername) this.currentUserSubject.next(storedUsername);
  }


  Registeruser(user: User): Observable<any> {
    const headers = new HttpHeaders({
      accept: '*/*',
      'Content-Type': 'application/json', // corrected content type
    });

    return this.http.post<any>(this.signupUrl, user, { headers });
  }

  forgetpassword(user: User): Observable<any> {
    const headers = new HttpHeaders({
      accept: '*/*',
      'Content-Type': 'application/json', // corrected content type
    });
    return this.http.post<forgotpwdResponse>(this.forgetpwdUrl, user, { headers });
   
  } 
  sendWelcomeEmail(email: string, name: string) {
    const params = new HttpParams()
      .set('email', email)
      .set('name', name);

    //const url = `${this.welcomeMailUrl}/send-welcome`;
    const urlWithParams = `${this.welcomeMailUrl}?email=${email}&name=${name}`;
    // return this.http.post(urlWithParams, {});
    return this.http.post(urlWithParams,   {});
  } 
 

SendPwdEmail(email: string, name: string, pwd: string) { 
  const url = `${this.PasswordMailURL}`; 
  const params = new HttpParams()
      .set('email', email)
      .set('name', name)
      .set('pwd', pwd); 
  // If your backend expects headers
  return this.http.post(url,  null, { params }); 
  // Or if your backend expects query params in URL
  // const urlWithParams = `${url}?email=${email}&name=${name}&pwd=${pwd}`;
  // return this.http.post(urlWithParams, {});
}


GetPopulateMenu(type: string): Observable<{ result: { menuList: MenuItem[] } }> {
  const token = localStorage.getItem('token'); // or sessionStorage.getItem('token');
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

  switch (type) { 
    case 'Super Admin':
      return this.http.get<{ result: { menuList: MenuItem[] } }>(this.SuperAdminMenuURL, { headers })
      case 'Admin':
        return this.http.get<{ result: { menuList: MenuItem[] } }>(this.AdminMenulURL, { headers })
    case 'Customer':
      return this.http.get<{ result: { menuList: MenuItem[] } }>(this.CustomerMenuURL, { headers });
    default:
      return this.http.get<{ result: { menuList: MenuItem[] } }>(this.AgentMenuURL, { headers });
  }
}

GetPprofile(name: string): Observable<UserProfileResponse> {
  const token = localStorage.getItem('token'); 
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/x-www-form-urlencoded'
  });
 
  const urlWithParams = `${this.GetProfileurl}?userName=${name}`;
  // return this.http.post(urlWithParams, {});
  return this.http.post<UserProfileResponse>(urlWithParams, {},{headers}); 
}


Changepassword(user: User): Observable<forgotpwdResponse> {
  const token = localStorage.getItem('token'); 
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token || ''}`,
    'Content-Type': 'application/json'
  }); 
  return this.http.post<forgotpwdResponse>(this.Changepwdurl, user, { headers });
}


changePwdEmail(email: string, name: string, pwd: string) { 
  const url = `${this.changepwdMailURL}`; 
  const params = new HttpParams()
      .set('email', email)
      .set('name', name)
      .set('pwd', pwd); 
  // If your backend expects headers 
  return this.http.post(url,  null, { params }); 
  // Or if your backend expects query params in URL
  // const urlWithParams = `${url}?email=${email}&name=${name}&pwd=${pwd}`;
  // return this.http.post(urlWithParams, {});
}





GetProfileList(): Observable<ApiResponse> { 
  const token = localStorage.getItem('token'); 
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/x-www-form-urlencoded'
  }); 
  return this.http.post<ApiResponse>(this.GetProfileListurl,null, {headers}); 
}

DelProfile(user: User): Observable<any> {
  const token = localStorage.getItem('token');

  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token ?? ''}`,
    'Content-Type': 'application/json'
  });

  return this.http.post<any>(this.Deluserurl, user, { headers });
}


EditProfile(name: string): Observable<UsereditProfileResponse> {
  const token = localStorage.getItem('token'); 
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/x-www-form-urlencoded'
  });
 
  const urlWithParams = `${this.Edituserurl}?userName=${name}`;
  // return this.http.post(urlWithParams, {});
  return this.http.post<UsereditProfileResponse>(urlWithParams, {},{headers}); 
}




LoadRole(): Observable<RoleResponse> {
  const token = localStorage.getItem('token'); 
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/x-www-form-urlencoded'
  }); 
  // return this.http.post(urlWithParams, {});
  return this.http.post<RoleResponse>(this.Roleurl, {},{headers}); 
}

UpdateProfile(user: User): Observable<any> {
  const token = localStorage.getItem('token'); 
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token ?? ''}`,
    'Content-Type': 'application/json'
  });

  return this.http.post<any>(this.UpdateProfileurl, user, { headers });
}













LoadMasterPriority(): Observable<any> {
  const token = localStorage.getItem('token'); 
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/x-www-form-urlencoded'
  });  
  return this.http.get<any>(this.MSTPRIORITYurl,{headers}); 
}




LoadMasterstatus(): Observable<any> {
  const token = localStorage.getItem('token'); 
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/x-www-form-urlencoded'
  });  
  return this.http.get<any>(this.TASKSTATUSurl,{headers}); 
}

LoadMastercategory(): Observable<any> {
  const token = localStorage.getItem('token'); 
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/x-www-form-urlencoded'
  });  
  return this.http.get<any>(this.TASKCATEGORYurl,{headers}); 
}


LoadMasterproject(): Observable<any> {
  const token = localStorage.getItem('token'); 
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/x-www-form-urlencoded'
  });  
  return this.http.get<any>(this.PROJECTLISTurl,{headers}); 
}
 

}



