import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router, ActivatedRoute } from '@angular/router';
import { RoleResponse, Role } from '../model/editprofileuser';
import { UsereditProfileResponse, UsereditProfileResult } from '../model/editprofileuser';

@Component({
  selector: 'app-viewuser',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './viewuser.component.html',
  styleUrl: './viewuser.component.css'
}) 

export class ViewuserComponent implements OnInit {
  form!: FormGroup;
  roles: Role[] = [];
  errorMessage = '';

 
  constructor(
    private authService: AuthService,
  
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    // Initialize the form
    this.form = new FormGroup({
      firstname: new FormControl({ value: '', disabled: true }, Validators.required),
      lastname: new FormControl({ value: '', disabled: true }, Validators.required),
      roleid: new FormControl({ value: '', disabled: true }, Validators.required),
      username: new FormControl({ value: '', disabled: true }, Validators.required), // disable username edit
      // emailid: new FormControl('', [Validators.required, Validators.email]),
       //mobileno: new FormControl('', Validators.required) 
       emailid: new FormControl({ value: '', disabled: true }, [
        Validators.required,
        Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/)
      ]),
    
      mobileno: new FormControl({ value: '', disabled: true }, [
        Validators.required,
        Validators.pattern(/^[0-9]{10}$/)
      ])
    });

    // Load dropdown roles
    this.authService.LoadRole().subscribe({
      next: (res: RoleResponse) => {
        this.roles = res.response.result;
      },
      error: (err) => {
        this.showTemporaryError('Failed to load roles:');
      }
    });

    // Load user by username from route
    const userName = this.route.snapshot.paramMap.get('userName');
    if (userName) {
      this.authService.EditProfile(userName).subscribe({
        next: (res: UsereditProfileResponse) => {
          const user = res.response.result;
            this.form.patchValue({
            firstname: user.firstname,
            lastname: user.lastname,
            roleid: user.roleId,
            username: user.userName,
            emailid: user.emailId,
            mobileno: user.mobileNo
          });
        },
        error: (err) => {
          this.showTemporaryError('Failed to load user:');
        }
      });
    } 
  }
 

  updateUser(): void {
    if (this.form.invalid) {
      this.showTemporaryError('Please fill all required fields OR check Email and Mobile No.');
      return;
    } 
    if (confirm('Are you sure you want to update this user?')) {
      // Get raw value including disabled fields
      const formData = this.form.getRawValue();

      this.authService.UpdateProfile(formData).subscribe({
        next: () => {
          this.showTemporaryError('User profile updated successfully!');
          setTimeout(() => {
            this.router.navigate(['/user']);
          }, 1000);
        },
        error: (err) => {
          console.error('Error updating user:', err);
          this.showTemporaryError('Failed to update user');
        }
      });
    }
  }

  goToUserPage(): void {
    this.router.navigate(['/user']);
  }

  private showTemporaryError(message: string): void {
        this.errorMessage = message;
        setTimeout(() => {
          this.errorMessage = '';
        }, 2000);
      }


    
}
