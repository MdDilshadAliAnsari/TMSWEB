import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Mastercategory } from '../model/editprofileuser';

@Component({
  selector: 'app-taskcategory',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './taskcategory.component.html',
  styleUrl: './taskcategory.component.css'
})
export class TaskcategoryComponent {
  errorMessage: string = '';
  Mastercategory: Mastercategory[] = [];
  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}
  ngOnInit(): void {
    this.getCategory();
  }

  getCategory(): void {
    this.authService.LoadMastercategory().subscribe({
      next: (res: any) => {
        this.Mastercategory = res.response.result.result as Mastercategory[];  // <-- Fix here
        if (this.Mastercategory.length > 0) { 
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
