import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TaskResponseItem } from '../model/task.model';
import { TaskService } from '../services/Task.service';
import { DropDownlistService } from '../services/dropdownlist.service';
import { TaskDetails } from '../model/task.model';
 
@Component({
  selector: 'app-add-new-task',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './add-new-task.component.html',
  styleUrl: './add-new-task.component.css'
})
export class AddNewTaskComponent {
  errorMessage: string = '';
  projectdropdownlist:        any[] = [];             // Holds dropdown options
  projectselecteddropdown:    number = 0;            // For two-way binding
  Catdropdownlist:            any[] = [];           // Holds dropdown options
  Catselecteddropdown:        number = 0;          // For two-way binding
  PRIORITYdropdownlist:       any[] = [];         // Holds dropdown options
  PRIORITYselecteddropdown:   number = 0;        // For two-way binding
  TaskName: string = '';
  DueDate: string = '';

  constructor(
    private taskService: TaskService,
    private ddlService: DropDownlistService,
    private router: Router,
    private route: ActivatedRoute 
  ) {}


  ngOnInit(): void {
    this.loadDropdown('PROJECT'); 
    this.loadDropdown('TASKCATEGORY'); 
    this.loadDropdown('MSTPRIORITY'); 
  }
  private showError(message: string): void {
    this.errorMessage = message;
    setTimeout(() => (this.errorMessage = ''), 5000);
  }

  goToAllticketPage(): void {
    this.router.navigate(['/Allticket']);
  }

  loadDropdown(type: string) {
    this.ddlService.GetPopulatedropdown(type).subscribe({
      next: (res: any) => { 
        if(type=="PROJECT")
        {this.projectdropdownlist = res.response.result.result;  }
        if(type=="TASKCATEGORY")
        {this.Catdropdownlist = res.response.result.result;  }
        if(type=="MSTPRIORITY")
        {this.PRIORITYdropdownlist = res.response.result.result;  }
        
      },
      error: (err) => {
        console.error('Error loading dropdown:', err);
      }
    });
  }


  submitNewTask(): void {

    if (
      this.projectselecteddropdown    == 0   ||
      this.PRIORITYselecteddropdown   == 0   ||
      this.Catselecteddropdown        == 0   ||
      this.TaskName                   ==""   ||
      this.DueDate                    ==""    
    ) {
      this.showError('Kindly enter valid input');
      return;
    } 
 
    const now = new Date();
    const formattedDate = this.GenerateSerialNo(now);
    const newTask: TaskDetails = {
      taskid          : 0,
      taskserialno    : formattedDate,
      projectid       : this.projectselecteddropdown,
      description     : this.TaskName,
      taskspriorityid : this.PRIORITYselecteddropdown ,
      taskcategoryid  : this.Catselecteddropdown,
      duedate         :  this.DueDate,
      userid          : 0,
      isdeleted       : 0,
      createdby       : 1,
      createdon       : new Date().toISOString(),
      updatedby       : 1,
      updatedon       : new Date().toISOString()
    };
    this.taskService.NewTask(newTask).subscribe({
      next: (res:any) => {
        this.showError('Task submitted successfully');
        this.TaskName                 ="";
        this.projectselecteddropdown  =0;
        this.PRIORITYselecteddropdown =0;
        this.Catselecteddropdown      =0;
        this.DueDate                  ="" ;
        console.log(res);
      },
      error: (err) => {
        this.showError('Error submitting task');
        console.error(err);
      }
    });
  } 


  GenerateSerialNo(date: Date): string {
    const pad = (n: number) => n.toString().padStart(2, '0');
    
    return date.getFullYear().toString() +
           pad(date.getMonth() + 1) +
           pad(date.getDate()) +
           pad(date.getHours()) +
           pad(date.getMinutes())  
          +pad(date.getSeconds());
  }

 

  
}
