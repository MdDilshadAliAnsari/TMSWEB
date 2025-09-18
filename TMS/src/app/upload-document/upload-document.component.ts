

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TaskResponseItem } from '../model/task.model';
import { TaskService } from '../services/Task.service';
import { DropDownlistService } from '../services/dropdownlist.service';
import { TaskDetails } from '../model/task.model';


@Component({
  selector: 'app-upload-document',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './upload-document.component.html',
  styleUrl: './upload-document.component.css'
}) 
export class UploadDocumentComponent {
 
  ticketId: number = 0; 
  errorMessage: string = '';
  taskDetails: TaskResponseItem[] = [];  
  taskList: string[] = [];
  commentText: string = '';
  selectedFile: File | null = null;
 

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
     
    if (!this.selectedFile) {
      this.showError('Kindly choose file to upload!');
    }
    else
    {
      const formData = new FormData();
      formData.append('UploadTaskDocument', this.selectedFile, this.selectedFile.name); 
      alert(this.taskDetails[0].task.taskid);
     
      this.showError('File uploaded successfully!');
    }

     
  
  } 
  
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }


  onUpload(): void {
    if (!this.selectedFile) {
      alert('Please select a file.');
      return;
    }
  
    const taskId = this.taskDetails[0]?.task?.taskid;
  
    if (!taskId) {
      this.showError('Task ID not found.');
      return;
    }
  
    const formData = new FormData();
    formData.append('file', this.selectedFile);
  
    this.taskService.uploadDoc(formData, taskId).subscribe({
      next: (res: any) => {
        console.log('Upload successful', res);
        this.showError('File uploaded successfully!');
      },
      error: (err) => {
        console.error('Upload error', err);
        this.showError('Upload failed');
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
           this.taskService.loadAllDocument(ID).subscribe((res:any) => {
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
