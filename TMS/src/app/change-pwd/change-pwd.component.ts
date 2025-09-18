import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../model/user';
import { AuthService } from '../services/auth.service';
import { ActivatedRoute ,Params } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { forgotpwdResponse  } from '../model/forgotpwdResponse';
 

@Component({
  selector: 'app-change-pwd',
  standalone: true,
  imports: [FormsModule, CommonModule,ReactiveFormsModule],
  templateUrl: './change-pwd.component.html',
  styleUrl: './change-pwd.component.css'
})

export class ChangePwdComponent {
  errorMessage: string = '';   
  user: User = new User();
  mainpwd: string = ''; 
  confpwd: string = ''; 
  
 
  constructor(private authService: AuthService,private router: Router, private route: ActivatedRoute) 
  {  } 
  async changePwd(): Promise<void> {
    this.errorMessage   = ''; // Clear previous error
    const Currentpwd    = atob(localStorage.getItem('pwd') || ''); 
    const username      = localStorage.getItem('username');
    if (!username) {
      this.errorMessage = 'User not logged in or session expired.';
      this.clearErrorAfterDelay();
      return;
    } 
    this.user.username = username;
  
    // Validate inputs
    if (!this.mainpwd || !this.confpwd || !this.user.pwd?.trim()) {
      this.errorMessage = 'Please fill in all required fields.';
      this.clearErrorAfterDelay();
      return;
    }
    if (Currentpwd !== this.mainpwd) {
      this.errorMessage = 'Current Passwords is Invalid!!!.';
      this.clearErrorAfterDelay();
      return;
    }
  
    if (this.confpwd !== this.user.pwd) {
      this.errorMessage = 'Passwords do not match.';
      this.clearErrorAfterDelay();
      return;
    }
  
    try {
      const res: forgotpwdResponse | undefined = await this.authService.Changepassword(this.user).toPromise();

      if (res?.response?.userData) {
       

        const { emailid, username, pwd } = res.response.userData;
        await this.TriggerMail(emailid, username, pwd); 

      } else {
        this.errorMessage = 'No user found with the provided details.';
        this.clearErrorAfterDelay();
      }
    } catch (error) {
      console.error('Error in changePwd:', error);
      this.errorMessage = 'Something went wrong. Please try again.';
      this.clearErrorAfterDelay();
    }
  } 

  async TriggerMail(email: string, name: string, pwd: string): Promise<void> {
    try {
      const res = await this.authService.changePwdEmail(email, name, pwd).toPromise();
      this.errorMessage = 'Email sent successfully. Check your inbox!';
      this.clearErrorAfterDelay();
      this.user.pwd = '';
      this.mainpwd = '';
      this.confpwd='';
      console.log('Email API response:', res);
      localStorage.clear();
      sessionStorage.clear();
      this.router.navigate(['/login'], { queryParams: { pwdchanged: 'true' } }); 
    } catch (error) {
      console.error('Error sending email:', error);
      this.errorMessage = 'Failed to send email.';
      this.clearErrorAfterDelay(3000);
    }
  }
  
  // Utility method to clear error after delay
  clearErrorAfterDelay(delay: number = 2000): void {
    setTimeout(() => {
      this.errorMessage = '';
    }, delay);
  }
   
  
}
