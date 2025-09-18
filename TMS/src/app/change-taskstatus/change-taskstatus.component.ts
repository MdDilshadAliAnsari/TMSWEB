import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TaskResponseItem } from '../model/task.model';
import { TaskService } from '../services/Task.service';
import { DropDownlistService } from '../services/dropdownlist.service';


@Component({
  selector: 'app-change-taskstatus',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './change-taskstatus.component.html',
  styleUrl: './change-taskstatus.component.css'
})
export class ChangeTaskstatusComponent {

  ticketId: number = 0; 
  errorMessage: string = '';
  taskDetails: TaskResponseItem[] = []; 
  Statusdropdownlist: any[] = []; // Holds dropdown options
  Statusselecteddropdown: number = 0; // For two-way binding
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
        this.Statusdropdownlist = res.response.result.result;  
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
 
    let strstatus: number;
  
    switch (this.taskDetails[0].status) {
      case "New":
        strstatus = 1;
        break;
      case "In Progress":
        strstatus = 2;
        break;
      case "Resolved":
        strstatus = 3;
        break;
      case "Closed":
        strstatus = 4;
        break;
      default:
        strstatus = 0;
        break;
    }
   
  
    if (
      this.Statusselecteddropdown == 0 ||
      this.Statusselecteddropdown == 1  
    ) {
      this.showError('Kindly choose a valid status');
      return;
    } 
    if (strstatus == this.Statusselecteddropdown) {
      this.showError('Kindly choose a different status');
      return;
    }
 
    const taskId = selectedTask.taskid;
    const statusId = this.Statusselecteddropdown; 
    this.taskService.ChangeTaskStatus(taskId, statusId).subscribe({
      next: (res:any) => {
        this.showError('Status updated successfully');
        this.LoadData();
      },
      error: (err) => {
        this.showError('Error updating status');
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
          this.taskService.loadAllStatusByID(ID).subscribe((res:any) => {
            this.taskList = res.response.result;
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
  this.loadDropdown('TASKSTATUS');   
  this.Statusselecteddropdown = this.taskDetails[0].StatusId as number;   
  }
}
