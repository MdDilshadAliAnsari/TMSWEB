import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TaskResponseItem } from '../model/task.model';
import { TaskService } from '../services/Task.service';
import { DropDownlistService } from '../services/dropdownlist.service';

@Component({
  selector: 'app-assign-task',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './assign-task.component.html',
  styleUrl: './assign-task.component.css'
})
export class AssignTaskComponent {

  ticketId: number = 0; 
  errorMessage: string = '';
  taskDetails: TaskResponseItem[] = []; 
  Userdropdownlist: any[] = []; // Holds dropdown options
  Userselecteddropdown: number = 0; // For two-way binding
  taskList: string[] = [];
 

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
  loadDropdown(type: string) {
    this.ddlService.GetPopulatedropdown(type).subscribe({
      next: (res: any) => { 
        this.Userdropdownlist = res.response.result.result;  
      },
      error: (err) => {
        console.error('Error loading dropdown:', err);
      }
    });
  }






  submitStatus(): void {
     const selectedTask = this.taskDetails?.[0]?.task;
  
    if (!selectedTask || !selectedTask.taskid) {
      this.showError('Task not found');
      return;
    }
    if (
        this.Userselecteddropdown == 0  
      ) {
        this.showError('Kindly choose a valid Resources to assign');
        return;
      }  
      const taskId = selectedTask.taskid;
      const userId = this.Userselecteddropdown; 
      this.taskService.AssignmentTask(taskId, userId).subscribe({
      next: (res:any) => {
        this.showError('Assignment Process done successfully');
        this.TriggerMail(taskId); 
        this.LoadData();
      },
      error: (err) => {
        this.showError('Error updating Assignment Process');
        console.error(err);
      }
    });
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
          
          // Load list of TaskStatus 
          const ID= this.taskDetails[0].task.taskid;
          this.taskService.loadAllAssinment(ID).subscribe((res:any) => {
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
  this.loadDropdown('ALLUSER');   
  this.Userselecteddropdown = this.taskDetails[0].StatusId as number;   
  }




  // Separate async method to send email
async TriggerMail(taskid: number ): Promise<void> {
  try { 
    const res = await this.taskService.AssignedTaskEmail(taskid).toPromise();
    this.showError('Email sent successfully. Check your mail !!!'); 
    console.log('Email API response:', res);
  } catch (error) {
    console.error('Error sending email:', error);
    this.showError('Failed to send email.');
     
  }
} 

}
