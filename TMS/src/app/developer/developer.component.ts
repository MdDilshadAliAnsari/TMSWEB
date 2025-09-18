

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
import {  UserProfileResult, ApiResponse } from '../model/userprofile.model'; 
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { User } from '../model/user';
import { MessageBoxComponent } from '../shared/message-box/message-box.component';

@Component({
  selector: 'app-developer',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule,MessageBoxComponent],
  templateUrl: './developer.component.html',
  styleUrl: './developer.component.css'
}) 

export class DeveloperComponent implements OnInit {
  errorMessage: string = '';  
  user: User = new User();
  users: UserProfileResult[] = []; 
  filteredEmployees: UserProfileResult[] = [];
  searchText = '';
  page = 1;
  pageSize = 20;
  showConfirmBox: boolean = false;
  confirmTitle: string = '';
  confirmMessage: string = '';
  // temporary holder for delete action
  userPendingDelete: { username: string; index: number } | null = null;

  constructor(private authService: AuthService,private router: Router,private route: ActivatedRoute) { } 

  ngOnInit() : void {
    this.authService.GetProfileList().subscribe({
      next: (res: ApiResponse) => {
        this.users = res.response.result.result.filter((user: any) => user.role === 'Developer');
        this.applyFilter();
      },
      error: (err) => {
        this.errorMessage = 'Error fetching user list data:';
        setTimeout(() => {
          this.errorMessage = '';
        }, 5000); 
      }
    });
  }


  
  applyFilter(): void {
    this.filteredEmployees = this.users.filter(emp =>
      Object.values(emp).some(val => val?.toString().toLowerCase().includes(this.searchText.toLowerCase()))
    );
  }



  onSearchChange(): void {
    this.applyFilter();
    this.page = 1;
  } 
  get pagedEmployees() {
    const start = (this.page - 1) * this.pageSize;
    return this.filteredEmployees.slice(start, start + this.pageSize);
  }  

//   deleteUser(username: string, index: number): void {
//     if (confirm('Are you sure you want to delete this user?')) { 
//      this.user.username=username;
//      this.user.userid=0;
//       this.authService.DelProfile(this.user).subscribe({
//         next: (res:any) => {
//           this.users.splice(index, 1); // Remove from UI 
//           this.errorMessage = 'User deleted successfully.';
//           setTimeout(() => {
//             this.errorMessage = '';
//           }, 5000); 
//              // ✅ Call ngOnInit to refresh data
//         this.ngOnInit();
//         },
//         error: () => {
//           this.errorMessage = 'Error in deleting user.';
//         setTimeout(() => {
//           this.errorMessage = '';
//         }, 5000); 
         
//         }
//       });
//     }
// }

Gotoeditform(username: string, index: number) { 
  this.router.navigate(['/Editprofile', username], { replaceUrl: true });
  }
 

  viewuser(username: string, index: number) { 
    this.router.navigate(['/viewuser', username], { replaceUrl: true });
    }




    

    onConfirmDelete(result: boolean) { 
      this.showConfirmBox = false;
    
      if (result && this.userPendingDelete) {
        const { username, index } = this.userPendingDelete;

        this.user.username=this.userPendingDelete.username;
        this.user.userid=0;
        this.authService.DelProfile(this.user).subscribe({
          next: () => {
            // ✅ If users is a normal array
            this.users.splice(index, 1); 
    
            this.showTemporaryError('User deleted successfully.'); 
            // refresh from backend if needed
            this.ngOnInit();
          },
          error: () => {
            this.showTemporaryError('Error in deleting user.'); 
          }
        });
    
        this.userPendingDelete = null; // clear temp storage
      } else {
        console.log('❌ Delete cancelled!');
        this.showTemporaryError('❌ Delete cancelled!');
      }
    }

    private showTemporaryError(message: string): void {
      this.errorMessage = message;
      setTimeout(() => {
        this.errorMessage = '';
      }, 2000);
    }
	
	
	
	
	
	
deleteUser(username: string, index: number): void {
  this.userPendingDelete = { username, index };
  this.confirmTitle = 'Confirm Delete';
  this.confirmMessage = `Are you sure you want to delete?\n\Customer: ${username}`;
  this.showConfirmBox = true;
}
}


 
 
