// import { Component } from '@angular/core';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../model/user';
import { AuthService } from '../services/auth.service';
import { ActivatedRoute ,Params } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { forgotpwdResponse } from '../model/forgotpwdResponse';
 


@Component({
  selector: 'app-forgetpwd',
  standalone: true,  
  imports: [FormsModule, CommonModule,ReactiveFormsModule],
  templateUrl: './forgetpwd.component.html',
  styleUrl: './forgetpwd.component.css'
})
export class ForgetpwdComponent {
  errorMessage: string = '';   
  user: User = new User();
 
  constructor(private authService: AuthService,private router: Router, private route: ActivatedRoute) 
  {  } 
  
async Forgetpwd(): Promise<void> {
  this.errorMessage = ''; // Clear error first

  if (!this.user.username || !this.user.emailid) {
    this.errorMessage = 'Kindly fill all details properly...';
    setTimeout(() => {
      this.errorMessage = '';
    }, 2000);
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const email = (this.user.emailid || '').trim();

  if (!emailPattern.test(email)) {
    this.errorMessage = 'Please enter a valid email address.';
    setTimeout(() => (this.errorMessage = ''), 2000);
    return;
  }

  try {
    const res: forgotpwdResponse = await this.authService.forgetpassword(this.user).toPromise();

    if (res && res.response && res.response.userData) {
      const { emailid, username, pwd } = res.response.userData;
      // Now trigger mail
      await this.TriggerMail(emailid, username, pwd);
    } else {
      this.errorMessage = 'No user found with given details.';
    }
  } catch (error) {
    console.error('Error in Forgetpwd:', error);
    this.errorMessage = 'Something went wrong. Please try again.';
    setTimeout(() => (this.errorMessage = ''), 2000);
  }
}

// Separate async method to send email
async TriggerMail(email: string, name: string, pwd: string): Promise<void> {
  try { 
    const res = await this.authService.SendPwdEmail(email, name, pwd).toPromise();
    this.errorMessage = 'Email sent successfully. Check your mail !!!';
    setTimeout(() => (this.errorMessage = ''), 2000);
    this.user.username='';
    this.user.emailid='';
    console.log('Email API response:', res);
  } catch (error) {
    console.error('Error sending email:', error);
    this.errorMessage = 'Failed to send email.';
    setTimeout(() => (this.errorMessage = ''), 3000);
  }
} 
  goTologin() {
      this.router.navigate(['/login']);
    }
  

  }
