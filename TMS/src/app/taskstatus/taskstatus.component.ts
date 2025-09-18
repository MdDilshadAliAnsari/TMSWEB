import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Masterstatus } from '../model/editprofileuser';

@Component({
  selector: 'app-taskstatus',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './taskstatus.component.html',
  styleUrl: './taskstatus.component.css'
})
export class TaskstatusComponent {
  errorMessage: string = '';
  Masterstatus: Masterstatus[] = [];

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.getStatus();
  }

  getStatus(): void {
    this.authService.LoadMasterstatus().subscribe({
      next: (res: any) => {
        this.Masterstatus = res.response.result.result as Masterstatus[];  // <-- Fix here
        if (this.Masterstatus.length > 0) { 
         // alert(this.Masterstatus[0].name);
        }
      },
      error: (err) => {
        this.showTemporaryError('Error fetching role list.');
        console.error(err);
      }
    });
  }

  private showTemporaryError(message: string): void {
    this.errorMessage = message;
    setTimeout(() => {
      this.errorMessage = '';
    }, 5000); // use a consistent duration
  }
}
