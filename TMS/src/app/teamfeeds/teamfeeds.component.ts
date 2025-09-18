import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../services/Task.service';
import { Router, ActivatedRoute } from '@angular/router';  
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-teamfeeds',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './teamfeeds.component.html',
  styleUrl: './teamfeeds.component.css'
})
export class TeamfeedsComponent {
  isLoading: boolean = true;   // loader flag
  tickets: TeamFeedResponse[] = [];
  errorMessage: string = '';
  constructor(private taskService: TaskService,private router: Router,private route: ActivatedRoute) { } 

  ngOnInit(): void { 
    this.isLoading = true;   // show spinner
    this.LoadTEAMFEED();
    this.isLoading = false;  // hide spinner after binding
  }

  LoadTEAMFEED(): void {
    this.taskService.loadTeamFeed().subscribe((res: any) => {
      const result = res?.response?.result?.[0] || {}; 
      
      try {
        // 1. Parse the JSON string
        const parsed = JSON.parse(result?.data || '[]');  // ✅ default empty array

        // 2. Ensure parsed is an array
        if (Array.isArray(parsed)) {
          this.tickets = parsed.map((item: any) => ({
            mainId : item.mainId ?? '0',
            id     : item.id ?? '0',
            title  : item.title ?? 'NA',
            user   : item.user ?? 'NA',
            date   : item.date ?? 'NA',
            status : item.status ?? 'NA'
          }));
        } else {
          // If single object instead of array
          this.tickets = [{
            mainId : parsed.mainId ?? '0',
            id     : parsed.id ?? '0',
            title  : parsed.title ?? 'NA',
            user   : parsed.user ?? 'NA',
            date   : parsed.date ?? 'NA',
            status : parsed.status ?? 'NA'
          }];
        }
      } catch (e) {
        console.error("Invalid JSON in result.data", e);
        this.tickets = [];
      }
    });
  } 

  changeStatus(mainId: number) { 
    if(mainId > 0)  
    {
      this.router.navigate(['/changeTaskstatus',mainId]);
    }
    else
    {

      this.showError('This is Virtual Data which is showing "No Recoerd found!!!"');
    }
  
    
  }


  

  addComment(mainId: number) { 
    if(mainId > 0)  
    {
    this.router.navigate(['/AddcommentTask',mainId]);
    }
    else
    {

      this.showError('This is Virtual Data which is showing "No Recoerd found!!!"');
    }
  }

  private showError(message: string): void {
    this.errorMessage = message;
    setTimeout(() => (this.errorMessage = ''), 5000);
  }
}

interface TeamFeedResponse {
  mainId    : number;
  id        : string;
  title     : string;
  user      : string;
  date      : string;
  status    : string;
}