// import { Component } from '@angular/core';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { User } from '../model/user';
import { AuthService } from '../services/auth.service';

import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

 
 

@Component({
  selector: 'app-register',
  standalone: true, 
  imports: [FormsModule, CommonModule,ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent { 
  user: User = new User();
  repwd: string = '';  
  errorMessage: string = ''; 
  acceptedTerms: boolean = false;
   
  

  constructor(private RegService: AuthService ,private router: Router  ) { 
    
  }


  Register(): void { 
    this.errorMessage = ''; // clear before check  

   
    if ( this.user.firstname =="" || this.user.lastname =="" ||
         this.user.emailid ==""   || this.user.mobileno =="" ||
         this.user.username ==""  || this.user.pwd =="" 
       ) {
      this.errorMessage = 'kindly fill all details properly...'; 
      setTimeout(() => {
        this.errorMessage = '';
      }, 2000);
      return;
    }
      
const mobilePattern = /^[0-9]{10}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const mobile = (this.user.mobileno || '').trim();
const email = (this.user.emailid || '').trim();

if (!mobilePattern.test(mobile)) {
  this.errorMessage = 'Kindly enter a valid 10-digit mobile number.';
  setTimeout(() => (this.errorMessage = ''), 2000);
  return;
}

if (!emailPattern.test(email)) {
  this.errorMessage = 'Please enter a valid email address.';
  setTimeout(() => (this.errorMessage = ''), 2000);
  return;
}
   
    if (this.user.pwd !== this.repwd) {
      this.errorMessage = 'Passwords not match...';

      setTimeout(() => {
        this.errorMessage = '';
      }, 2000);
      return;
    }

    if (!this.acceptedTerms) {
      this.errorMessage = 'You must agree to the terms to proceed..'; 
      setTimeout(() => {
        this.errorMessage = ''; 
      }, 2000); 
      return;
    }
 
       
    //call api to store data 
    this.user.roleid=3;
    this.RegService.Registeruser(this.user).subscribe({
      next: (res) => {  

        if (res && res.response && res.response.userData) {
          this.TriggerMail(this.user.emailid,this.user.username);
          this.router.navigate(['/login'], { queryParams: { registered: 'true' } }); 
          this.errorMessage = 'Successfully registration done!!!.';
          setTimeout(() => {
            this.errorMessage = '';
          }, 2000);
           
        } else {
          this.errorMessage = ' Email Id  Or Mobile No. already Exist!!!!!!.';
          setTimeout(() => {
            this.errorMessage = '';
          }, 3000);
        }

          
      },
      error: (err) => {
        this.errorMessage = 'There is some error ,kindly try after some time.';
        setTimeout(() => {
          this.errorMessage = '';
        }, 2000);
      },
    }); 
    
    
  }

  goTologin() {
      this.router.navigate(['/login']);
    }

    TriggerMail(email: string, name: string) {
      this.RegService.sendWelcomeEmail(email, name)
      .subscribe({
        next: res => console.log('Email sent', res),
        error: err => console.error('Error sending email', err)
      });
    }
  
}
