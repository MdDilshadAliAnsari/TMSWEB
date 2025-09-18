import { OnInit, Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TaskService } from '../../services/Task.service';
import { SharedDataService } from '../../services/shared-data.service';
import { Subscription } from 'rxjs';
import { InitialsPipe } from '../../services/initials.pipe';
import { SharedValue } from '../../services/shared-data.service'; 

interface Statuses {
  [key: string]: number;
  New: number;
  InProgress: number;
  Resolved: number;
  Hold: number;
  Closed: number;
}

interface IssueData {
  label: string;
  statuses: Statuses;
}

@Component({
  selector: 'app-noof-ticketsameissue',
  standalone: true,
  imports: [CommonModule, FormsModule,InitialsPipe],
  templateUrl: './noof-ticketsamessue.component.html',
  styleUrls: ['./noof-ticketsamessue.component.css']
})
export class NoofTicketsamessueComponent implements OnInit, OnDestroy {
  loadAnalyticsPart3: IssueData[] = [];
  issueData: IssueData[] = []; // ✅ Added property for storing data
  subscription?: Subscription;
  maxValue: number = 0;
  stype:string='';
  constructor(
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute,
    private sharedService: SharedDataService
  ) {}

  // ngOnInit(): void {
  //   this.subscription = this.sharedService.currentValue$.subscribe((val: number) => {
     
     
  //     this.LoadData1(Number(val), "Day");
  //   });
  // }

  ngOnInit(): void { 
    this.subscription = this.sharedService.currentValue$.subscribe((val: SharedValue) => {
      const numVal =  (val.value);
      const type =  (val.type); 
      const currentUrl = this.router.url;  
      
        switch (currentUrl) {
          case '/Analytics':
            this.stype='Day';   // week
            break;
    
          case '/WeeklyAnalytics':
            this.stype='Week';  // month
            break;
    
          case '/MonthlyAnalytics':
            this.stype='Month';  // quarter
            break;
          case '/YearlyAnalytics':
            this.stype='Year';  // quarter
              break;
          default:
            this.stype='Custom';   // fallback
            break;
        }
      this.LoadData1(numVal, this.stype);
    });   
  }
 


  LoadData1(value: string, type: string): void {
    this.taskService.loadAnalytics3(value, type).subscribe({
      next: (res: any) => {
        // ✅ Get raw data string
        const rawData1 = res?.response?.result?.[0]?.data;
        const rawData=rawData1.replace("label", "label");
       
        if (rawData) {

          try {
            // ✅ Step 1: Ensure it's a valid JSON array string
            const jsonArrayString = `[${rawData}]`;
       
            // ✅ Step 2: Parse into array of objects
            this.loadAnalyticsPart3 = JSON.parse(jsonArrayString);
          
            // ✅ Step 3: Assign to issueData
            this.issueData = this.loadAnalyticsPart3 as IssueData[];
  
            // ✅ Example: Console log to see JS object format
            console.log(this.issueData);
  
          } catch (e) {
            console.error('Error parsing data JSON:', e);
          } 
        } else {
          console.warn('No data found in response');
          this.issueData = [];
          this.yTicks = [];
        }
      },
      error: (err) => {
        console.error('Failed to load dashboard data:', err);
        this.issueData = [];
        this.yTicks = [];
      }
    });
  }

  yTicks: number[] = []; // ✅ Make yTicks a property so we can update it dynamically

  getStatusColor(status: string): string {
    const colors: Record<string, string> = {
      New: '#f94144',
      InProgress: '#f3722c',
      Resolved: '#90be6d',
      Hold: '#ddd',
      Closed: '#577590'
    };
    return colors[status] || '#ccc';
  }

  getStatusOrder(): string[] {
    return ['New', 'InProgress', 'Resolved', 'Hold', 'Closed'];
  }

  getTotal(label: { statuses: { [key: string]: number } }): number {
    return Object.values(label.statuses).reduce((sum, v) => sum + v, 0);
  }
  
  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }









  // issueData: IssueData[] = [
  //   {
  //     label: 'Hardware Failure',
  //     statuses: { New: 25, InProgress: 18, Resolved: 12,Hold: 2, Closed: 13 }
  //   },
  //   {
  //     label: 'Network',
  //     statuses: { New: 12, InProgress: 14, Resolved: 25,Hold: 2, Closed: 22 }
  //   },
  //   {
  //     label: 'WINS Configuration',
  //     statuses: { New: 21, InProgress: 22, Resolved: 25,Hold: 5, Closed: 15 }
  //   },
  //   {
  //     label: 'CMS',
  //     statuses: { New: 35, InProgress: 31, Resolved: 21,Hold: 2, Closed: 25 }
  //   },
  //   {
  //     label: 'DNS',
  //     statuses: { New: 21, InProgress: 12, Resolved: 21, Hold: 3,Closed: 51 }
  //   },
  //   {
  //     label: 'Registry Configuration',
  //     statuses: { New: 13, InProgress: 33, Resolved: 32, Hold: 1,Closed: 33 }
  //   }
  // ];

  // maxValue = Math.max(
  //   ...this.issueData.map(issue =>
  //     Object.values(issue.statuses).reduce((sum, v) => sum + v, 0)
  //   )
  // );

  // yTicks = Array.from({ length: 6 }, (_, i) => i * (Math.ceil(this.maxValue / 5))).reverse();

  // getStatusColor(status: string): string {
  //   const colors: Record<string, string> = {
  //     New: '#f94144',
  //     InProgress: '#f3722c',
  //     Resolved: '#90be6d',
  //     Hold: '#ddd',
  //     Closed: '#577590'
  //   };
  //   return colors[status] || '#ccc';
  // }

  // getStatusOrder(): string[] {
  //   return ['New', 'InProgress', 'Resolved','Hold', 'Closed'];
  // }
  // getTotal(label: { statuses: { [key: string]: number } }): number {
  //   return Object.values(label.statuses).reduce((sum, v) => sum + v, 0);
  // }
}
