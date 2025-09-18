import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { MasterPriority } from '../model/editprofileuser';

@Component({
  selector: 'app-master-priority',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './master-priority.component.html',
  styleUrl: './master-priority.component.css'
})
export class MasterPriorityComponent {
  errorMessage: string = '';
  MasterPriorities: MasterPriority[] = [];

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.getPriority();
  }

  getPriority(): void {
    this.authService.LoadMasterPriority().subscribe({
      next: (res: any) => {
        this.MasterPriorities = res.response.result.result as MasterPriority[];  // <-- Fix here
        if (this.MasterPriorities.length > 0) { 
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
