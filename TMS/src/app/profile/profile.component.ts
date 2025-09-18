import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserProfileResponse, UserProfileResult } from '../model/userprofile.model';


@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  errorMessage: string = '';    
  userDetails!: UserProfileResult;
  constructor(  
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute)
   { 
   } 

   ngOnInit(): void {
    this.showProfile(); // ✅ automatically call on load
  }
  showProfile(): void {
    const username = localStorage.getItem('username');

    if (!username) {
      this.showTemporaryError('Something went wrong. Kindly contact the Admin!');
      return;
    }

    this.authService.GetPprofile(username).subscribe({
      next: (res: UserProfileResponse) => {
        const result = res?.response?.result;
        if (result) {
          this.userDetails = result;
        } else {
          this.showTemporaryError('Invalid user data received.');
        }
      },
      error: (err) => {
        console.error('Error fetching user details:', err);
        this.showTemporaryError('Error fetching user details. Please try again.');
      }
    });
  }

  private showTemporaryError(message: string): void {
    this.errorMessage = message;
    setTimeout(() => {
      this.errorMessage = '';
    }, 2000);
  }


}
