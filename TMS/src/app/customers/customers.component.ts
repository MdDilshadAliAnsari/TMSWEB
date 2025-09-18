import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TaskResponseItem } from '../model/task.model';
import { TaskService } from '../services/Task.service';
 

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './customers.component.html',
  styleUrl: './customers.component.css'
})
export class CustomersComponent {
  isLoading: boolean = true;   // loader flag
   
  errorMessage: string = ''; 
  taskList: string[] = [];
 

  constructor(
    private taskService: TaskService, 
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void { 
    this.isLoading = true;   // show spinner
     this.LoadData();   
     this.isLoading = false;  // hide spinner after binding
	 
  }

  private showError(message: string): void {
    this.errorMessage = message;
    setTimeout(() => (this.errorMessage = ''), 5000);
  } 
  goToAllticketPage(): void {
    this.router.navigate(['/dashboard']);
  }
 LoadData() { 
    this.taskService.loadAllContact('Customers').subscribe((res:any) => {
    this.taskList = res.response.result.map((item: any) => item.assignmentDetails);
    });
  } 
  getUsername(email: string): string {
    return email?.split('@')[0] || '';
  }

}
