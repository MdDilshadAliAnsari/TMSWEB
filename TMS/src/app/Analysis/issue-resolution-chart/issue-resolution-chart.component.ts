import { OnInit, Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TaskService } from '../../services/Task.service';
import { SharedDataService } from '../../services/shared-data.service';
import { Subscription } from 'rxjs';
import { InitialsPipe } from '../../services/initials.pipe';
import { SharedValue } from '../../services/shared-data.service'; 



interface IssueData {
  label: string;
  value: number;
} 

@Component({
  selector: 'app-issue-resolution-chart',
  standalone: true,
  imports: [CommonModule, FormsModule, InitialsPipe],
  templateUrl: './issue-resolution-chart.component.html',
  styleUrl: './issue-resolution-chart.component.css'
})
export class IssueResolutionChartComponent implements OnInit, OnDestroy {
  loadAnalyticsPart3: IssueData[] = [];
  issueData: IssueData[] = [];
  subscription?: Subscription;
  maxValue: number = 0; 
  stype:string='';
 // yTicks: number[] = []; // ✅ Declare here














  constructor(
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute,
    private sharedService: SharedDataService
  ) {}

  ngOnInit(): void { 
    const currentUrl = this.router.url;  
      this.subscription = this.sharedService.currentValue$.subscribe((val: SharedValue) => {
      const numVal =  (val.value);
      const type =  (val.type);  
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
    this.taskService.loadAnalytics6(value, type).subscribe({
      next: (res: any) => {
        const rawData = res?.response?.result?.[0]?.data;

        if (rawData) {
          try {
            // ✅ Step 1: Wrap in [] and fix JSON format
            const jsonArrayString =
              `[${rawData.replace(/(\w+)\s*:/g, '"$1":').replace(/'/g, '"')}]`;

            // ✅ Step 2: Parse into array of objects
            this.loadAnalyticsPart3 = JSON.parse(jsonArrayString);

            // ✅ Step 3: Assign to issueData
            this.issueData = this.loadAnalyticsPart3;

           // ✅ Find max using function
           this.maxValue = this.getMaxValue();

            console.log('Parsed issue data:', this.issueData);
            this.maxValue = this.getMaxValue();
             // ✅ Generate y-axis ticks
          this.yTicks = Array.from({ length: 6 }, (_, i) =>
          i * (Math.ceil(this.maxValue / 5))
        ).reverse();
 

          } catch (e) {
            console.error('Error parsing data JSON:', e, rawData);
            this.issueData = [];
          }
        } else {
          console.warn('No data found in response');
          this.issueData = [];
        }
      },
      error: (err) => {
        console.error('Failed to load dashboard data:', err);
        this.issueData = [];
      }
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
  getMaxValue(): number {
    if (!this.issueData || this.issueData.length === 0) {
      return 0;
    }
    return Math.max(...this.issueData.map(item => item.value));
  }
 
 
  yTicks = Array.from({ length: 6 }, (_, i) => i * (Math.ceil(this.maxValue / 5))).reverse(); 
}
