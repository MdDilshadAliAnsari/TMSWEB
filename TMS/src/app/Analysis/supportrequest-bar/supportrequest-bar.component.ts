// import { OnInit , Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router, ActivatedRoute } from '@angular/router';
// import { TaskService } from '../../services/Task.service';
// import { SharedDataService } from '../../services/shared-data.service';
import { OnInit, Component ,OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TaskService } from '../../services/Task.service';
import { SharedDataService } from '../../services/shared-data.service';
import { Subscription } from 'rxjs';
 import { SharedValue } from '../../services/shared-data.service';
@Component({
  selector: 'app-supportrequest-bar',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './supportrequest-bar.component.html',
  styleUrl: './supportrequest-bar.component.css'
})
export class SupportrequestBarComponent implements OnInit, OnDestroy{
  loadAnalyticsPart1  : any[] = []; 
  subscription?: Subscription;
  stype:string='';
 
  dataPoints: {
    x: number,
    y: number,
    value: number,
    label: string,
    datasetLabel: string
  }[] = []; 

  constructor(
    private taskService: TaskService, 
    private router: Router,
    private route: ActivatedRoute,
    private sharedService: SharedDataService ,
   
  ) {}

  // ngOnInit(): void {
  //   this.subscription = this.sharedService.currentValue$.subscribe((val: number) => {
  //     const valnum = val;   
  //     this.LoadData1(Number(valnum),"Day");
  //   });
   
  // }

  ngOnInit(): void {
    this.subscription = this.sharedService.currentValue$.subscribe((val: SharedValue) => {
      if (val) {
        const valnum = val.value;
        const type   = val.type; 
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
        this.LoadData1(valnum,this.stype);
  
      }
    });
  }
  
  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

   
    

  LoadData1(value: string, type: string): void {
    this.taskService.loadAnalytics1(value, type).subscribe({
      next: (res: any) => {
        this.loadAnalyticsPart1 = res?.response?.result || [];
  
        if (this.loadAnalyticsPart1.length > 0) {  
        } else {
          alert('No data found');
        }
      },
      error: (err) => {
        console.error('Failed to load dashboard data:', err);
        this.loadAnalyticsPart1 = [];
      }
    });
  }
   
  
 
}
