// import { Component } from '@angular/core';
// import { Router } from '@angular/router';
// // // // import { Component } from '@angular/core';
// // // // import { Router } from '@angular/router';
// // // // import { FormsModule } from '@angular/forms';
// // // // import { CommonModule } from '@angular/common';

import { Component,OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { User } from '../model/user';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { LoginResponse } from '../model/login-response';
import { ActivatedRoute ,Params } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true, 
 imports: [FormsModule, CommonModule], 
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent { 
  errorMessage: string = '';  
  rememberMe: boolean = false;
  user: User = new User();
 
  constructor(private authService: AuthService,private router: Router, private route: ActivatedRoute) {
     
  } 
  
   ngOnInit(): void {
    const savedUsername = localStorage.getItem('rememberedUsername');
    if (savedUsername) {
      this.user.username = savedUsername;
      this.rememberMe = true;
    }

     // Show success message after registration
     this.route.queryParams.subscribe((params: Params)  => {
      if (params['registered'] === 'true') {
        this.errorMessage = 'Registration successful. Please login.';
        setTimeout(() => {
          this.errorMessage = '';
        }, 5000);
      }

      if (params['forgetpwd'] === 'true') {
        this.errorMessage = 'Successfully send your password in your mail Id!!!. Please check inbox.';
        setTimeout(() => {
          this.errorMessage = '';
        }, 5000);
      }

      if (params['pwdchanged'] === 'true') {
        this.errorMessage = 'Successfully change your password !!!. Please login with your new password.';
        setTimeout(() => {
          this.errorMessage = '';
        }, 5000);
      }
    });
  }
  

  login(): void {
    if (!this.user.username || !this.user.pwd) {
      this.errorMessage = 'Please enter User Name & Password.';
      setTimeout(() => {
        this.errorMessage = '';
      }, 2000);
      return;
    }

    this.authService.login(this.user).subscribe({
      next: (res: LoginResponse) => {
        if (this.rememberMe) {
          localStorage.setItem('rememberedUsername', this.user.username);
        } else {
          localStorage.removeItem('rememberedUsername');
        }
        if (res.token) {  
          this.authService.setUsername(res.userName); // assuming response has 'username'
          localStorage.setItem('token', res.token); 
          localStorage.setItem('userRole', res.userRole); 
          localStorage.setItem('userName', res.userName); 
          
          const encodedPwd = btoa(this.user.pwd); // base64 encode
          localStorage.setItem('pwd', encodedPwd);
     
          this.router.navigate(['/dashboard']);
        } else {
          this.errorMessage = 'Login response invalid';
        }
      },
      error: (err) => {
        this.errorMessage = 'Invalid login credentials';
        setTimeout(() => {
          this.errorMessage = '';
        }, 2000);
      },
    });
  }

  goToRegister() {
      this.router.navigate(['/register']);
    }
    goToForgetpwd() {
      this.router.navigate(['/forgetpwd']);
    }
}
