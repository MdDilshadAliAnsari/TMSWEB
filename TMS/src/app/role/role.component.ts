import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Role, RoleResponse  } from '../model/editprofileuser';

@Component({
  selector: 'app-role',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './role.component.html',
  styleUrls: ['./role.component.css'] // use plural 'styleUrls'
})
export class RoleComponent implements OnInit {
  errorMessage: string = '';
  roles: Role[] = [];

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.getRoles();
  }

  getRoles(): void {
    this.authService.LoadRole().subscribe({
      next: (res:RoleResponse) => {
        this.roles = res.response.result;
         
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
