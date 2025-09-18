import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TaskResponseItem } from '../model/task.model';
import { TaskService } from '../services/Task.service';
import { DropDownlistService } from '../services/dropdownlist.service';

@Component({
  selector: 'app-view-task',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './view-task.component.html',
  styleUrls: ['./view-task.component.css']
})
export class ViewTaskComponent implements OnInit {
  ticketId: number = 0; 
  errorMessage: string = '';
  taskDetails: TaskResponseItem[] = [];
  mailList: string='';
   
  MailAttachment: any[] = []; // Holds MailAttachment  
  DocumentAttachment: any[] = []; // Holds MailAttachment  


  constructor(
    private taskService: TaskService,
    private ddlService: DropDownlistService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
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
         
            // Load Mail
            this.taskService.loadMailByID(this.ticketId).subscribe({
              next: (res: any) => {
                this.mailList = res.response.concatenated || 'No email  preview available';;
              },
              error: (err) => {
                this.showError('Error fetching mail data');
                console.error('Mail API error:', err);
              }
            });



            // Load Mail attachment
            this.taskService.loadMailAttachmentByID(this.ticketId).subscribe({
              next: (res: any) => {
                this.MailAttachment = res.response.result;
              },
              error: (err) => {
                this.showError('Error fetching mail data');
                console.error('Mail API error:', err);
              }
            });


              // Load Document attachment
              this.taskService.loadDocByID(this.ticketId).subscribe({
                next: (res: any) => {
                  this.DocumentAttachment = res.response.result;
                },
                error: (err) => {
                  this.showError('Error fetching mail data');
                  console.error('Mail API error:', err);
                }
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
  goCloseTicket(): void {
    const mainIdStr = this.route.snapshot.paramMap.get('MainId');
    const mainId = mainIdStr ? Number(mainIdStr) : 0;

    if(this.taskDetails[0].status=='Closed')
    {
      this.showError('Task already closed!!!'); 
      return;
    }
 
    if(mainIdStr)
    { 
      if (confirm('Are you sure you want to close this task?'))
      {
        this.taskService.DeleteTask(mainId).subscribe({
          next: (res:any) => {
           
            this.showError('Task Closed successfully.'); 
            this.ngOnInit();
          },
          error: () => {
            this.showError('Error in deleting user.');
          }
        });

      }
    }
   
  }


  
  DownloadDoc(FileName: string): void { 
 
    this.taskService.DownloadDoc(FileName).subscribe({  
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
  
}
