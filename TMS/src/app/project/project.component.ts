import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Masterproject } from '../model/editprofileuser';


@Component({
  selector: 'app-project',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project.component.html',
  styleUrl: './project.component.css'
})
export class ProjectComponent {

  errorMessage: string = '';
  Masterproject: Masterproject[] = [];
  
  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}


  ngOnInit(): void {
    this.getProject();
  }

  getProject(): void {
    this.authService.LoadMasterproject().subscribe({
      next: (res: any) => {
        this.Masterproject = res.response.result.result as Masterproject[];  // <-- Fix here
        if (this.Masterproject.length > 0) { 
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
