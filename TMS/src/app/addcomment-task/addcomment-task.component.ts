import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TaskResponseItem } from '../model/task.model';
import { TaskService } from '../services/Task.service';
import { DropDownlistService } from '../services/dropdownlist.service';



@Component({
  selector: 'app-addcomment-task',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './addcomment-task.component.html',
  styleUrl: './addcomment-task.component.css'
})
export class AddcommentTaskComponent {
 
  ticketId: number = 0; 
  errorMessage: string = '';
  taskDetails: TaskResponseItem[] = [];  
  taskList: string[] = [];
  commentText: string = '';

 
 

  constructor(
    private taskService: TaskService,
    private ddlService: DropDownlistService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.LoadData(); 
  }

  private showError(message: string): void {
    this.errorMessage = message;
    setTimeout(() => (this.errorMessage = ''), 5000);
  }
  getUsername(email: string): string {
    return email?.split('@')[0] || '';
  }  
  submitComment(): void {
    const selectedTask = this.taskDetails?.[0]?.task;
    const taskId = selectedTask.taskid; 
    if (this.commentText.trim()) {
      this.taskService.AddcommentTask(taskId,this.commentText).subscribe({
        next: (res:any) => {
          this.showError('Comment added successfully!');
          this.commentText = ''; // Clear text area
          this.LoadData(); 
        },
        error: (err) => {
          this.showError('Error adding comment');
          console.error(err);
        }
      });
    } else {
      this.showError('Please enter a comment');
    }
  
  } 
  goToAllticketPage(): void {
    this.router.navigate(['/Allticket']);
  }
 LoadData() {
  const mainIdStr = this.route.snapshot.paramMap.get('MainId');

  if (mainIdStr) {
    this.ticketId = Number(mainIdStr); 
    this.taskService.loadTaskByID(this.ticketId).subscribe({
      next: (res: any) => { 
        console.log('API response:', res); 
        // Safely map response
        if (res?.response?.result?.length > 0) {
          const result = res?.response.result;
          this.taskDetails = result as TaskResponseItem[] ; 
          
          // Load list of TaskComment 
          const ID= this.taskDetails[0].task.taskid;
            this.taskService.loadAllcommentID(ID).subscribe((res:any) => { 
            this.taskList = res.response.result.map((item: any) => item.assignmentDetails);
          });

        }
         else 
         {
          this.showError('No task found for the given ID.');
        }
      },
      error: (err) => {
        this.showError('Error fetching task data');
        console.error('API error:', err);
      }
    });
  } else {
    this.showError('Invalid or missing task ID');
  } 
  
  }
}
