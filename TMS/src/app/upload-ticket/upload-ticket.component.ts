import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TaskResponseItem } from '../model/task.model';
import { TaskService } from '../services/Task.service'; 
import { TaskDetails } from '../model/task.model';
 

@Component({
  selector: 'app-upload-ticket',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './upload-ticket.component.html',
  styleUrl: './upload-ticket.component.css'
})
export class UploadTicketComponent {
  errorMessage: string = '';
  selectedFile!: File;
  isBlinking = false; 
 isLoading: boolean = false;   // loader flag
  
  constructor(
    private taskService: TaskService, 
    private router: Router,
    private route: ActivatedRoute 
  ) {}




  onFileSelected(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
      this.selectedFile = target.files[0];
    }
  }

  onUpload(): void {
    this.isLoading = true;   // show spinner
    if (!this.selectedFile) {
      alert('Please select a file.');
      return;
    } 
  
    const formData = new FormData();
    formData.append('file', this.selectedFile);
  
    this.taskService.uploadTaskExcel(formData).subscribe({
      next: (res: any) => {
        console.log('Upload successful', res);
        this.showError('File uploaded successfully!'); 
        this.isLoading = false;  // hide spinner after binding
      },
      error: (err) => {
        console.error('Upload error', err);
        this.showError('Upload failed');         
        this.isLoading = false;  // hide spinner after binding
      }
    });
  }

  DownloadDoc(FileName: string): void {  
    this.taskService.DownloadTemplate(FileName).subscribe({  
      next: (res: Blob) =>      
      {
        const blob = new Blob([res]);
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = FileName;
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
      },
      error: (err) => {
        this.showError('Error Downloading file');
        console.error('Mail API error:', err);
      }
    });
  }
  private showError(message: string): void {
    this.errorMessage = message;
    setTimeout(() => (this.errorMessage = ''), 5000);
  }
  getUsername(email: string): string {
    return email?.split('@')[0] || '';
  }
  goToAllticketPage(): void {
    this.router.navigate(['/Allticket']);
  }
}
